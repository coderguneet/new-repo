import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/lib/models';
import { withAuth } from '@/lib/auth';

export const GET = withAuth(async (_req: NextRequest) => {
  await connectDB();
  const users = await User.find({}, '-password');  // never send passwords
  return NextResponse.json(users);
});
