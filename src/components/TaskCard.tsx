'use client';

import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task, Activity } from '@/src/types';
import { MessageSquare, Calendar, Flag, User, History } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface TaskCardProps {
  task: Task;
  onClick: (task: Task) => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task._id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const priorityColors = {
    Low: 'bg-blue-100 text-blue-700',
    Medium: 'bg-amber-100 text-amber-700',
    High: 'bg-rose-100 text-rose-700',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onClick(task)}
      className={cn(
        "bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing group",
        isDragging && "opacity-50 ring-2 ring-blue-500",
        task.status === 'In Progress' && "border-l-4 border-l-blue-500 shadow-blue-100/50",
        task.status === 'Done' && "opacity-60"
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase", priorityColors[task.priority])}>
          {task.priority}
        </span>
        <span className="text-xs text-gray-400">#{task._id.slice(-4)}</span>
      </div>
      <h4 className={cn("text-sm font-semibold text-gray-800 leading-tight mb-3", task.status === 'Done' && "line-through decoration-gray-400")}>
        {task.title}
      </h4>
      {task.description && (
        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{task.description}</p>
      )}
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2 overflow-hidden">
          {task.assigneeId ? (
            <div className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-700" title={task.assigneeId.email}>
              {task.assigneeId.email.substring(0, 2).toUpperCase()}
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400" title="Unassigned">
              ?
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          {task.dueDate && (
            <span className="flex items-center gap-1 text-gray-400">
              <Calendar className="w-3 h-3" />
              <span className="text-[10px]">{new Date(task.dueDate).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}</span>
            </span>
          )}
          {task.comments.length > 0 && (
            <div className="flex items-center gap-1 text-gray-400">
              <MessageSquare className="w-3 h-3" />
              <span className="text-[10px]">{task.comments.length}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
