"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@workos-inc/authkit-nextjs/components';
import ThemeToggle from './ThemeToggle';

export default function Sidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const NavLink = ({ href, label, className = '' }: { href: string; label: string; className?: string }) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`px-3 py-2 rounded-md text-sm ${active ? 'bg-slate-900 text-white' : 'hover:bg-slate-200 dark:hover:bg-slate-800'} ${className}`}
      >
        {label}
      </Link>
    );
  };
  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 border-r border-slate-200 dark:border-slate-800 p-4 flex flex-col gap-4 bg-white dark:bg-slate-900">
      <div className="text-lg font-bold">Dissociative Support</div>
      <nav className="flex flex-col gap-1">
        <NavLink href="/" label="Home" />
        <NavLink href="/journal" label="Journal" />
        <NavLink href="/chat" label="Chat" />
        <NavLink href="/contacts" label="Contacts" />
        <NavLink href="/grounding" label="Grounding" />
        <NavLink href="/breathing" label="Breathing" />
        <NavLink href="/focus" label="Focus" />
        <NavLink href="/stress" label="Stress Relief" />
      </nav>
      <div className="mt-auto flex flex-col gap-2">
        <ThemeToggle />
        {user && <div className="text-xs opacity-80 break-all">{user.email}</div>}
        {user && (
          <button onClick={() => { void signOut(); }} className="text-xs px-3 py-2 rounded-md bg-red-500 text-white hover:bg-red-600">
            Sign out
          </button>
        )}
      </div>
    </aside>
  );
}


