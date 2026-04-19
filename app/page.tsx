import Link from 'next/link';
import { getProfile, getProjects } from '@/lib/content';
import { ProjectCard } from '@/components/ProjectCard';

export default async function HomePage() {
  const profile = await getProfile();
  const projects = await getProjects();

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-cyan-800/50 bg-slate-900/70 p-8 md:p-14">
        <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1600')] bg-cover bg-center opacity-25" />
        <p className="mb-2 text-sm uppercase tracking-[0.2em] text-cyan-300">PCB Design Engineer</p>
        <h1 className="text-4xl font-bold md:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-xl text-emerald-300">{profile.title}</p>
        <p className="mt-6 max-w-2xl text-slate-200">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="btn-primary">View Projects</Link>
          <Link href="/contact" className="btn-secondary">Contact Me</Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold text-cyan-200">Featured Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">{projects.slice(0, 4).map((p: any) => <ProjectCard key={p._id || p.title} project={p} />)}</div>
      </section>
    </div>
  );
}
