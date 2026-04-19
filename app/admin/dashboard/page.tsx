'use client';

import { useEffect, useState } from 'react';

type Project = any;

type Profile = any;

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile>({ skills: { hardware: [], tools: [], technologies: [] }, contact: {} });
  const [projects, setProjects] = useState<Project[]>([]);
  const [media, setMedia] = useState<any[]>([]);
  const [newProject, setNewProject] = useState({ title: '', description: '', tools: '', features: '', githubUrl: '', demoUrl: '' });

  async function loadAll() {
    const [pRes, prRes, mRes] = await Promise.all([fetch('/api/profile'), fetch('/api/projects'), fetch('/api/media')]);
    setProfile(await pRes.json());
    setProjects(await prRes.json());
    setMedia(await mRes.json());
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function saveProfile() {
    await fetch('/api/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(profile) });
    alert('Profile updated');
  }

  async function uploadFiles(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.length) return;
    const formData = new FormData();
    Array.from(e.target.files).forEach((file) => formData.append('files', file));
    const res = await fetch('/api/media', { method: 'POST', body: formData });
    if (res.ok) loadAll();
  }

  async function addProject() {
    await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newProject,
        tools: newProject.tools.split(',').map((x) => x.trim()),
        features: newProject.features.split(',').map((x) => x.trim()),
      }),
    });
    setNewProject({ title: '', description: '', tools: '', features: '', githubUrl: '', demoUrl: '' });
    loadAll();
  }

  async function deleteProject(id: string) {
    await fetch(`/api/projects?id=${id}`, { method: 'DELETE' });
    loadAll();
  }

  async function uploadCv(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.[0]) return;
    const data = new FormData();
    data.append('cv', e.target.files[0]);
    await fetch('/api/cv', { method: 'POST', body: data });
    loadAll();
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-cyan-200">Admin Dashboard</h1>

      <section className="card space-y-3">
        <h2 className="text-xl font-semibold">Profile Management</h2>
        <input className="w-full rounded bg-slate-800 p-2" value={profile.name || ''} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Name" />
        <textarea className="h-24 w-full rounded bg-slate-800 p-2" value={profile.bio || ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} placeholder="Biography" />
        <input className="w-full rounded bg-slate-800 p-2" value={profile.contact?.email || ''} onChange={(e) => setProfile({ ...profile, contact: { ...profile.contact, email: e.target.value } })} placeholder="Contact email" />
        <button className="btn-primary" onClick={saveProfile}>Save Profile</button>
      </section>

      <section className="card space-y-3">
        <h2 className="text-xl font-semibold">CV Management</h2>
        <input type="file" accept="application/pdf" onChange={uploadCv} />
        {profile.cvFile && <a className="text-cyan-300 underline" href={profile.cvFile}>Current CV</a>}
      </section>

      <section className="card space-y-3">
        <h2 className="text-xl font-semibold">Project Management</h2>
        <input className="w-full rounded bg-slate-800 p-2" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} placeholder="Project title" />
        <textarea className="h-20 w-full rounded bg-slate-800 p-2" value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} placeholder="Project description" />
        <input className="w-full rounded bg-slate-800 p-2" value={newProject.tools} onChange={(e) => setNewProject({ ...newProject, tools: e.target.value })} placeholder="Tools (comma separated)" />
        <input className="w-full rounded bg-slate-800 p-2" value={newProject.features} onChange={(e) => setNewProject({ ...newProject, features: e.target.value })} placeholder="Features (comma separated)" />
        <input className="w-full rounded bg-slate-800 p-2" value={newProject.githubUrl} onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })} placeholder="GitHub URL" />
        <input className="w-full rounded bg-slate-800 p-2" value={newProject.demoUrl} onChange={(e) => setNewProject({ ...newProject, demoUrl: e.target.value })} placeholder="YouTube demo URL" />
        <button className="btn-primary" onClick={addProject}>Add Project</button>

        <div className="space-y-2 pt-4">
          {projects.map((project) => (
            <div key={project._id} className="flex items-center justify-between rounded bg-slate-800/70 p-3">
              <span>{project.title}</span>
              <button className="text-red-400" onClick={() => deleteProject(project._id)}>Delete</button>
            </div>
          ))}
        </div>
      </section>

      <section className="card space-y-3">
        <h2 className="text-xl font-semibold">Media Library</h2>
        <input type="file" multiple accept="image/png,image/jpeg,image/jpg,image/gif" onChange={uploadFiles} />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {media.map((item) => (
            <div key={item._id} className="rounded border border-cyan-800/40 p-2">
              <img src={item.url} alt={item.caption || item.filename} className="h-24 w-full rounded object-cover" />
              <p className="mt-1 truncate text-xs">{item.filename}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
