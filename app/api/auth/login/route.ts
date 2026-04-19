import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import { Admin } from '@/models/Admin';
import { setAuthCookie, signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  await connectDB();
  const { email, password } = await req.json();
  const admin = await Admin.findOne({ email });

  if (!admin) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  const match = await bcrypt.compare(password, admin.passwordHash);
  if (!match) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

  const token = signToken({ email, role: 'admin' });
  setAuthCookie(token);
  return NextResponse.json({ ok: true });
}
