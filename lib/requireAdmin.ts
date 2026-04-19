import { NextRequest } from 'next/server';
import { verifyToken } from './auth';

export function isAdminRequest(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  const user = verifyToken(token);
  return user?.role === 'admin';
}
