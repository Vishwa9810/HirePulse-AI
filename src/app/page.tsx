import Link from "next/link";
import { ArrowRight, Brain, Calendar, LayoutDashboard } from "lucide-react";

const features = [
  { icon: LayoutDashboard, title: "Dual Dashboards", description: "Purpose-built workflows for students and recruiters." },
  { icon: Brain, title: "AI Insights", description: "Resume screening, hiring feedback, and skill-gap analysis." },
  { icon: Calendar, title: "Scheduling", description: "Mentorship and interview orchestration with reminders." }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-2xl bg-brand-gradient p-10 text-white shadow-soft">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-indigo-100">HirePulse AI</p>
          <h1 className="text-4xl font-semibold md:text-5xl">Modern recruiting ops for campus talent.</h1>
          <p className="mt-4 max-w-2xl text-indigo-100">A unified platform for students, recruiters, and admins with AI, analytics, and scheduling.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard/student" className="rounded-2xl bg-white px-5 py-3 font-medium text-brand-indigo">Student Dashboard</Link>
            <Link href="/dashboard/recruiter" className="rounded-2xl border border-white/40 px-5 py-3 font-medium text-white">Recruiter Dashboard</Link>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="glass rounded-2xl p-6">
              <Icon className="h-6 w-6 text-brand-indigo" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{description}</p>
            </article>
          ))}
        </div>
        <Link href="/auth" className="mt-10 inline-flex items-center gap-2 text-brand-indigo">
          Get started <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}
