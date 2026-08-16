'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { X, Send, History, Loader2 } from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';
import { getActivity } from '@/src/lib/api';
import { Task, User, Activity } from '@/src/types';

interface Props {
  task: Task | null;
  boardId: string;
  users: User[];
  initialStatus?: string;
  onClose: () => void;
  onSave: (taskData: Partial<Task>) => void;
  onAddComment?: (taskId: string, text: string) => void;
  isSaving?: boolean;
}

export function TaskModal({ task, boardId, users, initialStatus = 'To Do', onClose, onSave, onAddComment, isSaving }: Props) {
  const { token } = useAuth();
  const [title, setTitle]             = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority]       = useState<'Low' | 'Medium' | 'High'>(task?.priority || 'Medium');
  const [assigneeId, setAssigneeId]   = useState(task?.assigneeId?._id || '');
  const [dueDate, setDueDate]         = useState(task?.dueDate ? task.dueDate.split('T')[0] : '');
  const [newComment, setNewComment]   = useState('');

  // useQuery replaces the useEffect+fetch in the original TaskModal
  const { data: activities = [] } = useQuery<Activity[]>({
    queryKey: ['activity', task?._id],
    queryFn:  () => getActivity(token!, task!._id),
    enabled:  !!token && !!task,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title, description, priority,
      assigneeId: assigneeId ? (assigneeId as any) : undefined,
      dueDate: dueDate || undefined,
      boardId,
      status: task?.status || initialStatus,
    });
  };

  const handleAddComment = () => {
    if (newComment.trim() && task && onAddComment) {
      onAddComment(task._id, newComment);
      setNewComment('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">{task ? 'Edit Task' : 'New Task'}</h2>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-md"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 p-6 overflow-y-auto border-r">
            <form id="task-form" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} required
                  className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4}
                  className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select value={priority} onChange={e => setPriority(e.target.value as any)}
                    className="w-full border rounded-lg px-3 py-2">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Assignee</label>
                  <select value={assigneeId} onChange={e => setAssigneeId(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2">
                    <option value="">Unassigned</option>
                    {users.map(u => <option key={u._id} value={u._id}>{u.email}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Due Date</label>
                  <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2" />
                </div>
              </div>
            </form>
          </div>

          {task && (
            <div className="w-80 bg-slate-50 flex flex-col p-4 overflow-hidden">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <History className="w-4 h-4" /> Activity & Comments
              </h3>
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {task.comments.map(c => (
                  <div key={c._id} className="bg-white p-3 rounded-lg shadow-sm text-sm">
                    <div className="font-medium text-slate-700 mb-1">{c.userId?.email || 'Unknown'}</div>
                    <p className="text-slate-600">{c.text}</p>
                    <div className="text-xs text-slate-400 mt-2">{new Date(c.createdAt).toLocaleString()}</div>
                  </div>
                ))}
                {activities.map(a => (
                  <div key={a._id} className="text-sm text-slate-500 pl-4 border-l-2 border-slate-200 py-1">
                    <span className="font-medium text-slate-700">{a.userId?.email}</span> {a.details}
                    <div className="text-xs text-slate-400">{new Date(a.createdAt).toLocaleString()}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text" value={newComment} onChange={e => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 border rounded-lg px-3 py-2 text-sm"
                  onKeyDown={e => e.key === 'Enter' && handleAddComment()}
                />
                <button type="button" onClick={handleAddComment} disabled={!newComment.trim()}
                  className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-slate-50 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg font-medium text-slate-600 hover:bg-slate-200">Cancel</button>
          <button type="submit" form="task-form" disabled={isSaving}
            className="px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-70 flex items-center gap-2">
            {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
            {task ? 'Save Changes' : 'Create Task'}
          </button>
        </div>
      </div>
    </div>
  );
}
