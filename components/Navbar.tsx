import Link from 'next/link';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Projects', '/projects'],
  ['Blog', '/blog'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-cyan-900/40 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-bold tracking-wide text-cyan-300">
          Shadrack · PCB Engineer
        </Link>
        <nav className="hidden gap-4 text-sm md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-slate-300 transition hover:text-cyan-300">
              {label}
            </Link>
          ))}
        </nav>
        <Link className="text-xs text-cyan-400 underline" href="/admin/login">
          Admin
        </Link>
      </div>
    </header>
  );
}
