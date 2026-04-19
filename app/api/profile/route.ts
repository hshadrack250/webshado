import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Profile } from '@/models/Profile';
import { isAdminRequest } from '@/lib/requireAdmin';

export async function GET() {
  await connectDB();
  const profile = (await Profile.findOne()) || (await Profile.create({}));
  return NextResponse.json(profile);
}

export async function PUT(req: NextRequest) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const payload = await req.json();
  const profile = (await Profile.findOneAndUpdate({}, payload, { new: true, upsert: true })) as any;
  return NextResponse.json(profile);
}
