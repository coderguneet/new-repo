export interface User {
  _id: string;
  email: string;
  role: 'Admin' | 'Member';
}

export interface Board {
  _id: string;
  name: string;
  columns: string[];
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  status: string;
  assigneeId?: User;
  boardId: string;
  dueDate?: string;
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  text: string;
  userId: User;
  createdAt: string;
}

export interface Activity {
  _id: string;
  taskId: string;
  action: string;
  details: string;
  userId: User;
  createdAt: string;
}
