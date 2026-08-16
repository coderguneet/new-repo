'use client';

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task } from '@/src/types';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface KanbanColumnProps {
  id: string;
  title: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddTask: (status: string) => void;
}

export function KanbanColumn({ id, title, tasks, onTaskClick, onAddTask }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: {
      type: 'Column',
      title,
    },
  });

  const getDotColor = (title: string) => {
    switch (title.toLowerCase()) {
      case 'to do': return 'bg-gray-400';
      case 'in progress': return 'bg-blue-500';
      case 'review': return 'bg-amber-500';
      case 'done': return 'bg-green-500';
      default: return 'bg-indigo-500';
    }
  };

  return (
    <div className="flex flex-col gap-4 max-h-full">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${getDotColor(title)}`}></span>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
            {title}
          </h3>
          <span className="text-xs font-medium text-gray-400 px-1.5 py-0.5 bg-gray-200 rounded-full">
            {tasks.length}
          </span>
        </div>
        <button 
          onClick={() => onAddTask(title)}
          className="text-gray-400 hover:text-gray-600"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div 
        ref={setNodeRef}
        className={cn(
          "flex-1 overflow-y-auto space-y-3 transition-colors pb-4",
          isOver && "bg-slate-100/50 rounded-xl ring-2 ring-inset ring-blue-200"
        )}
      >
        <SortableContext items={tasks.map(t => t._id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task._id} task={task} onClick={onTaskClick} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
