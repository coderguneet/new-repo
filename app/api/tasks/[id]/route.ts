import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Task, Activity } from '@/lib/models';
import { verifyToken } from '@/lib/auth';

// PUT /api/tasks/[id] — update a task (status change, edit, etc.)
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = verifyToken(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await connectDB();
    const originalTask = await Task.findById(params.id);
    if (!originalTask) return NextResponse.json({ error: 'Task not found' }, { status: 404 });

    const body = await req.json();
    const task = await Task.findByIdAndUpdate(params.id, body, { new: true })
      .populate('assigneeId', 'email')
      .populate('comments.userId', 'email');

    // Log activity if the status changed (e.g. drag-and-drop)
    if (originalTask.status !== task?.status) {
      await Activity.create({
        taskId:  task?._id,
        action:  'Moved',
        details: `Moved from ${originalTask.status} to ${task?.status}`,
        userId:  user.userId,
      });
    }

    return NextResponse.json(task);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
