import { NextRequest, NextResponse } from 'next/server';
import slugify from 'slugify';
import { connectDB } from '@/lib/db';
import { Project } from '@/models/Project';
import { isAdminRequest } from '@/lib/requireAdmin';

export async function GET() {
  await connectDB();
  const projects = await Project.find().sort({ createdAt: -1 });
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const payload = await req.json();
  const baseSlug = slugify(payload.title || 'project', { lower: true, strict: true });
  const slug = `${baseSlug}-${Date.now()}`;
  const project = await Project.create({ ...payload, slug });
  return NextResponse.json(project);
}

export async function DELETE(req: NextRequest) {
  if (!isAdminRequest(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await connectDB();
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  await Project.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
