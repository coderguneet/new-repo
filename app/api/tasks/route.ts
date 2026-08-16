import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Task, Activity } from '@/lib/models';
import { verifyToken } from '@/lib/auth';

// POST /api/tasks — create a new task
export async function POST(req: NextRequest) {
  const user = verifyToken(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await connectDB();
    const { title, description, priority, boardId, assigneeId, dueDate, status } = await req.json();

    const task = new Task({ title, description, priority, boardId, assigneeId, dueDate, status });
    await task.save();

    await Activity.create({
      taskId:  task._id,
      action:  'Created',
      details: `Task created in ${status || 'To Do'}`,
      userId:  user.userId,
    });

    const populated = await task.populate([
      { path: 'assigneeId', select: 'email' },
      { path: 'comments.userId', select: 'email' },
    ]);

    return NextResponse.json(populated, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
