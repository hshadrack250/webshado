import { promises as fs } from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Profile } from '@/models/Profile';
import { isAdminRequest } from '@/lib/requireAdmin';

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();

  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(uploadDir, { recursive: true });

  const data = await req.formData();
  const file = data.get('cv') as File;
  if (!file || file.type !== 'application/pdf') {
    return NextResponse.json({ error: 'PDF only' }, { status: 400 });
  }

  const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
  const diskPath = path.join(uploadDir, filename);
  await fs.writeFile(diskPath, Buffer.from(await file.arrayBuffer()));
  const cvFile = `/uploads/${filename}`;

  const profile = await Profile.findOneAndUpdate({}, { cvFile }, { upsert: true, new: true });
  return NextResponse.json(profile);
}
