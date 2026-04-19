import { getProfile } from '@/lib/content';

export default async function AboutPage() {
  const profile = await getProfile();
  return (
    <div className="grid gap-8 md:grid-cols-[280px_1fr]">
      <aside className="card text-center">
        <img src={profile.profileImage || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600'} alt="Profile" className="mx-auto h-52 w-52 rounded-full object-cover" />
        <a href={profile.cvFile || '#'} className="btn-primary mt-5">Download CV</a>
      </aside>
      <section className="card space-y-5">
        <h1 className="text-3xl font-bold text-cyan-200">About Me</h1>
        <p>{profile.bio}</p>
        <h2 className="text-xl font-semibold text-emerald-300">My Journey</h2>
        <p>{profile.journey}</p>
        <h2 className="text-xl font-semibold text-emerald-300">Passion</h2>
        <p>{profile.passion}</p>
      </section>
    </div>
  );
}
