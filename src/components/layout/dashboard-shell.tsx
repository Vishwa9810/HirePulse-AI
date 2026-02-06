"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface DashboardShellProps {
  title: string;
  description: string;
  nav: { label: string; href: string }[];
  children: React.ReactNode;
}

export function DashboardShell({ title, description, nav, children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[240px_1fr] md:px-8">
        <aside className="glass rounded-2xl p-4">
          <h2 className="text-lg font-semibold">HirePulse AI</h2>
          <p className="mt-1 text-xs text-slate-600">{title}</p>
          <nav className="mt-6 space-y-2">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-indigo-50 hover:text-brand-indigo">
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main>
          <header className="mb-6">
            <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
            <p className="text-sm text-slate-600">{description}</p>
          </header>
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {children}
          </motion.section>
        </main>
      </div>
    </div>
  );
}
