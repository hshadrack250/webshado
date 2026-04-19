const posts = [
  'PCB Design Tutorials',
  'Electronics Projects',
  'Engineering Research',
  'AI Tools for Electronics',
];

export default function BlogPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-cyan-200">Blog / Articles</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post} className="card">
            <h2 className="text-xl font-semibold">{post}</h2>
            <p className="mt-2 text-sm text-slate-300">CMS-ready section for publishing detailed engineering posts.</p>
          </article>
        ))}
      </div>
    </div>
  );
}
