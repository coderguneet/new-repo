'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  DndContext, DragOverlay, closestCorners,
  KeyboardSensor, PointerSensor,
  useSensor, useSensors,
  DragStartEvent, DragOverEvent, DragEndEvent,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Menu, Loader2, AlertCircle } from 'lucide-react';

import { KanbanColumn } from './KanbanColumn';
import { TaskCard }     from './TaskCard';
import { TaskModal }    from './TaskModal';
import { useAuth }      from '@/src/context/AuthContext';
import { getTasks, getUsers, createTask, updateTask, addComment } from '@/src/lib/api';
import { Board, Task }  from '@/src/types';

interface Props {
  board: Board;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export function KanbanBoard({ board, isSidebarOpen, toggleSidebar }: Props) {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  // ── UI-only state (stays as useState — this is local, not server data) ──
  const [activeTask, setActiveTask]   = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTask, setModalTask]     = useState<Task | null>(null);
  const [newTaskStatus, setNewTaskStatus] = useState('To Do');
  const [searchQuery, setSearchQuery]     = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [filterStatus, setFilterStatus]     = useState('');
  const [filterDueDate, setFilterDueDate]   = useState('');

  // ── Server state: useQuery replaces fetchTasks + useEffect + setTasks ──
  const {
    data: tasks = [],
    isLoading: tasksLoading,
    error: tasksError,
  } = useQuery({
    queryKey: ['tasks', board._id],           // cache key — scoped to this board
    queryFn:  () => getTasks(token!, board._id),
    enabled:  !!token,
  });

  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn:  () => getUsers(token!),
    enabled:  !!token,
    staleTime: 1000 * 60 * 5, // users don't change often — cache for 5 minutes
  });

  // ── Mutations ────────────────────────────────────────────────────────────

  // Save task (create or update)
  const saveTaskMutation = useMutation({
    mutationFn: (taskData: Partial<Task>) =>
      modalTask
        ? updateTask(token!, modalTask._id, taskData)
        : createTask(token!, taskData),
    onSuccess: () => {
      // Invalidate the tasks cache — TanStack refetches for every subscribed component
      queryClient.invalidateQueries({ queryKey: ['tasks', board._id] });
      setIsModalOpen(false);
      setModalTask(null);
    },
  });

  // Add comment
  const addCommentMutation = useMutation({
    mutationFn: ({ taskId, text }: { taskId: string; text: string }) =>
      addComment(token!, taskId, text),
    onSuccess: (updatedTask) => {
      // Update the modal's task directly from the server response
      setModalTask(updatedTask);
      // Also invalidate so the board re-syncs
      queryClient.invalidateQueries({ queryKey: ['tasks', board._id] });
    },
  });

  // Move task (drag and drop)
  const moveTaskMutation = useMutation({
    mutationFn: ({ taskId, status }: { taskId: string; status: string }) =>
      updateTask(token!, taskId, { status }),

    // Optimistic update — move the card instantly, sync with server after
    onMutate: async ({ taskId, status }) => {
      // Cancel any in-flight refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ['tasks', board._id] });

      // Snapshot the previous state for rollback
      const previous = queryClient.getQueryData(['tasks', board._id]);

      // Immediately update the cache
      queryClient.setQueryData(['tasks', board._id], (old: Task[]) =>
        old.map(t => t._id === taskId ? { ...t, status } : t)
      );

      return { previous };
    },

    // If the server rejects, roll back to the snapshot
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(['tasks', board._id], context?.previous);
    },

    // Always sync with server truth after success or failure
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks', board._id] });
    },
  });

  // ── DnD handlers ─────────────────────────────────────────────────────────

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragStart = ({ active }: DragStartEvent) => {
    const task = tasks.find((t: Task) => t._id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return;
    const activeContainer = active.data.current?.task?.status;
    const overContainer   = over.data.current?.type === 'Column'
      ? over.id
      : over.data.current?.task?.status;

    if (!activeContainer || !overContainer || activeContainer === overContainer) return;

    // Visual-only optimistic update during drag (not persisted until dragEnd)
    queryClient.setQueryData(['tasks', board._id], (old: Task[]) =>
      old.map(t => t._id === active.id ? { ...t, status: overContainer as string } : t)
    );
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    const currentActiveTask = activeTask;
    setActiveTask(null);
    if (!over || !currentActiveTask) return;

    const newStatus = over.data.current?.type === 'Column'
      ? over.id
      : over.data.current?.task?.status;

    if (newStatus && currentActiveTask.status !== newStatus) {
      // This triggers the full onMutate → onError → onSettled cycle
      moveTaskMutation.mutate({ taskId: currentActiveTask._id, status: newStatus as string });
    }
  };

  // ── Filtering (pure client-side, no server call needed) ──────────────────

  const filteredTasks = tasks.filter((task: Task) => {
    if (searchQuery   && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filterAssignee && task.assigneeId?._id !== filterAssignee) return false;
    if (filterPriority && task.priority !== filterPriority) return false;
    if (filterStatus   && task.status   !== filterStatus)   return false;
    if (filterDueDate) {
      if (!task.dueDate) return false;
      if (task.dueDate.split('T')[0] !== filterDueDate) return false;
    }
    return true;
  });

  // ── Render ────────────────────────────────────────────────────────────────

  if (tasksError) {
    return (
      <div className="flex-1 flex items-center justify-center text-red-500 gap-2">
        <AlertCircle className="w-5 h-5" />
        Failed to load tasks. Please refresh.
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
      <header className="bg-white border-b flex flex-col shrink-0">
        <div className="h-16 flex items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-4">
            <button onClick={toggleSidebar} className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900">{board.name}</h2>
            {tasksLoading && <Loader2 className="w-4 h-4 animate-spin text-gray-400" />}
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
              Active Project
            </span>
          </div>
          <div className="relative">
            <input
              type="text" placeholder="Search tasks by title..."
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg text-sm w-64 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <svg className="w-4 h-4 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="px-8 py-3 border-t border-gray-100 flex gap-4 bg-gray-50/50 overflow-x-auto items-center">
          <span className="text-sm font-medium text-gray-500">Filters:</span>
          <select value={filterAssignee} onChange={e => setFilterAssignee(e.target.value)}
            className="text-sm border rounded-md px-3 py-1.5 bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">All Assignees</option>
            {users.map((u: any) => <option key={u._id} value={u._id}>{u.email}</option>)}
          </select>
          <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)}
            className="text-sm border rounded-md px-3 py-1.5 bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
            className="text-sm border rounded-md px-3 py-1.5 bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">All Statuses</option>
            {board.columns.map(col => <option key={col} value={col}>{col}</option>)}
          </select>
          <input type="date" value={filterDueDate} onChange={e => setFilterDueDate(e.target.value)}
            className="text-sm border rounded-md px-3 py-1.5 bg-white text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {(filterAssignee || filterPriority || filterStatus || filterDueDate || searchQuery) && (
            <button
              onClick={() => { setSearchQuery(''); setFilterAssignee(''); setFilterPriority(''); setFilterStatus(''); setFilterDueDate(''); }}
              className="text-sm text-blue-600 hover:text-blue-800 px-2 font-medium"
            >Clear</button>
          )}
        </div>
      </header>

      <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 min-h-0 overflow-y-auto overflow-x-hidden bg-[#F9FAFB]">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {board.columns.map(col => (
            <KanbanColumn
              key={col} id={col} title={col}
              tasks={filteredTasks.filter((t: Task) => t.status === col)}
              onTaskClick={task => { setModalTask(task); setIsModalOpen(true); }}
              onAddTask={status => { setNewTaskStatus(status); setModalTask(null); setIsModalOpen(true); }}
            />
          ))}

          <DragOverlay dropAnimation={{ sideEffects: defaultDropAnimationSideEffects({ styles: { active: { opacity: '0.4' } } }) }}>
            {activeTask ? (
              <div className="rotate-3 opacity-90 w-full">
                <TaskCard task={activeTask} onClick={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        {isModalOpen && (
          <TaskModal
            task={modalTask}
            boardId={board._id}
            users={users}
            initialStatus={newTaskStatus}
            onClose={() => { setIsModalOpen(false); setModalTask(null); }}
            onSave={(taskData) => saveTaskMutation.mutate(taskData)}
            onAddComment={(taskId, text) => addCommentMutation.mutate({ taskId, text })}
            isSaving={saveTaskMutation.isPending}
          />
        )}
      </div>
    </div>
  );
}
