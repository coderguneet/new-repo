import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Task, Activity } from '@/lib/models';
import { verifyToken } from '@/lib/auth';

// POST /api/tasks/[id]/comments — add a comment to a task
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = verifyToken(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    await connectDB();
    const { text } = await req.json();

    const task = await Task.findById(params.id);
    if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });

    task.comments.push({ text, userId: user.userId } as any);
    await task.save();

    await Activity.create({
      taskId:  task._id,
      action:  'Commented',
      details: 'Added a comment',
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
