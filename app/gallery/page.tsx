import { getProjects } from '@/lib/content';

export default async function GalleryPage() {
  const projects = await getProjects();
  const images = projects.flatMap((p: any) => p.images || []);
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-cyan-200">Gallery</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.length ? (
          images.map((img: any, i: number) => <img key={`${img.url}-${i}`} src={img.url} alt={img.caption || 'PCB image'} className="h-48 w-full rounded-xl object-cover" />)
        ) : (
          <p className="text-slate-300">Upload project images to populate the gallery.</p>
        )}
      </div>
    </div>
  );
}
