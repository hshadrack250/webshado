import { promises as fs } from 'fs';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
import { connectDB } from '@/lib/db';
import { Media } from '@/models/Media';
import { isAdminRequest } from '@/lib/requireAdmin';

const uploadDir = path.join(process.cwd(), 'public', 'uploads');
const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];

export async function GET() {
  await connectDB();
  const media = await Media.find().sort({ createdAt: -1 });
  return NextResponse.json(media);
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  await fs.mkdir(uploadDir, { recursive: true });

  const data = await req.formData();
  const files = data.getAll('files') as File[];

  const saved: any[] = [];
  for (const file of files) {
    if (!allowed.includes(file.type)) continue;
    const raw = Buffer.from(await file.arrayBuffer());
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    const diskPath = path.join(uploadDir, filename);

    if (file.type === 'image/gif') {
      await fs.writeFile(diskPath, raw);
    } else {
      const optimized = await sharp(raw).resize({ width: 1600, withoutEnlargement: true }).toBuffer();
      await fs.writeFile(diskPath, optimized);
    }

    const url = `/uploads/${filename}`;
    const record = await Media.create({ url, filename, contentType: file.type, size: file.size, caption: '' });
    saved.push(record);
  }

  return NextResponse.json(saved);
}

export async function DELETE(req: NextRequest) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const media = await Media.findByIdAndDelete(id);
  if (media?.filename) {
    const target = path.join(uploadDir, media.filename);
    await fs.unlink(target).catch(() => null);
  }
  return NextResponse.json({ ok: true });
}
