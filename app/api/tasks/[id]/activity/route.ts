import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Activity } from '@/lib/models';
import { verifyToken } from '@/lib/auth';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = verifyToken(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const activities = await Activity.find({ taskId: params.id })
    .populate('userId', 'email')
    .sort({ createdAt: -1 });

  return NextResponse.json(activities);
}
