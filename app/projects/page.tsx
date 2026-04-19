import { getProjects } from '@/lib/content';
import { ProjectCard } from '@/components/ProjectCard';

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-cyan-200">Projects Portfolio</h1>
      <div className="grid gap-6 md:grid-cols-2">{projects.map((project: any) => <ProjectCard key={project._id || project.title} project={project} />)}</div>
    </div>
  );
}
