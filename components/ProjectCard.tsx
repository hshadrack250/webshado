import Link from 'next/link';

type Project = {
  _id: string;
  title: string;
  description: string;
  tools: string[];
  images?: { url: string; caption?: string }[];
  githubUrl?: string;
  demoUrl?: string;
};

export function ProjectCard({ project }: { project: Project }) {
  const firstImage = project.images?.[0]?.url || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200';
  return (
    <article className="card overflow-hidden p-0">
      <img src={firstImage} alt={project.title} className="h-52 w-full object-cover" />
      <div className="space-y-3 p-5">
        <h3 className="text-xl font-semibold text-cyan-200">{project.title}</h3>
        <p className="text-sm text-slate-300">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tools?.map((tool) => (
            <span key={tool} className="rounded-full border border-cyan-800/50 px-3 py-1 text-xs text-cyan-300">
              {tool}
            </span>
          ))}
        </div>
        <div className="flex gap-3 text-sm">
          {project.githubUrl && (
            <Link href={project.githubUrl} className="text-cyan-300 underline">
              GitHub
            </Link>
          )}
          {project.demoUrl && (
            <Link href={project.demoUrl} className="text-emerald-300 underline">
              Demo
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
