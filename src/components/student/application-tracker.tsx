import { StatusChart } from "@/components/charts/status-chart";

const pipeline = [
  { status: "Applied", total: 14 },
  { status: "Screening", total: 6 },
  { status: "Interview", total: 4 },
  { status: "Selected", total: 2 },
  { status: "Rejected", total: 3 }
];

export function ApplicationTracker() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="glass rounded-2xl p-5">
        <h3 className="text-lg font-semibold">Application Pipeline</h3>
        <p className="text-sm text-slate-600">Kanban and table views can be toggled from state store.</p>
        <StatusChart data={pipeline} />
      </section>
      <section className="glass rounded-2xl p-5">
        <h3 className="text-lg font-semibold">AI Resume Screening</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>Match Score: 81%</li>
          <li>Missing Skills: Redis, System Design</li>
          <li>ATS Compatibility: 88%</li>
          <li>Suggestion: Add outcome-focused bullet points</li>
        </ul>
      </section>
    </div>
  );
}
