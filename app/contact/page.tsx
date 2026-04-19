import { getProfile } from '@/lib/content';

export default async function ContactPage() {
  const { contact = {} } = await getProfile();
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section className="card">
        <h1 className="mb-4 text-3xl font-bold text-cyan-200">Contact</h1>
        <ul className="space-y-2 text-slate-300">
          <li>Email: {contact.email || 'your-email@example.com'}</li>
          <li>LinkedIn: {contact.linkedin || 'https://linkedin.com/in/your-profile'}</li>
          <li>GitHub: {contact.github || 'https://github.com/your-user'}</li>
          <li>YouTube: {contact.youtube || 'https://youtube.com/@your-channel'}</li>
        </ul>
      </section>
      <form className="card space-y-3">
        <input className="w-full rounded-lg bg-slate-800 p-3" placeholder="Name" />
        <input className="w-full rounded-lg bg-slate-800 p-3" placeholder="Email" type="email" />
        <textarea className="h-32 w-full rounded-lg bg-slate-800 p-3" placeholder="Message" />
        <button type="button" className="btn-primary">Send Message</button>
      </form>
    </div>
  );
}
