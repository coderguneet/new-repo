import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET;

export interface TokenPayload {
  userId: string;
  email:  string;
  role:   'Admin' | 'Member';
}

export function signToken(payload: TokenPayload): string {
  if (!JWT_SECRET) throw new Error('JWT_SECRET environment variable is not set');
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

// Verifies the token from the Authorization header.
// Returns the decoded payload, or null if invalid/missing.
export function verifyToken(req: NextRequest): TokenPayload | null {
  if (!JWT_SECRET) return null;
  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) return null;

  const token = authHeader.slice(7);
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

// Wraps a route handler: returns 401 if token is missing/invalid.
// Usage: export const GET = withAuth(async (req, user) => { ... })
type AuthHandler = (req: NextRequest, user: TokenPayload) => Promise<NextResponse>;

export function withAuth(handler: AuthHandler) {
  return async (req: NextRequest) => {
    const user = verifyToken(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return handler(req, user);
  };
}

export function withAdmin(handler: AuthHandler) {
  return async (req: NextRequest) => {
    const user = verifyToken(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (user.role !== 'Admin') {
      return NextResponse.json({ error: 'Forbidden: Requires Admin role' }, { status: 403 });
    }
    return handler(req, user);
  };
}
