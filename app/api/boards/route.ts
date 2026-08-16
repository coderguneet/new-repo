import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Board } from '@/lib/models';
import { withAuth, withAdmin } from '@/lib/auth';

export const GET = withAuth(async () => {
  await connectDB();
  const boards = await Board.find();
  return NextResponse.json(boards);
});

export const POST = withAdmin(async (req: NextRequest) => {
  try {
    await connectDB();
    const { name } = await req.json();
    const board = new Board({ name });
    await board.save();
    return NextResponse.json(board, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
});
