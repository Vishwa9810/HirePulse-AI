const candidates = [
  { name: "Alex Turner", stage: "Shortlisted", score: 92 },
  { name: "Priya Shah", stage: "Interview", score: 87 },
  { name: "Sam Lee", stage: "Applied", score: 79 }
];

export function ATSOverview() {
  return (
    <section className="glass rounded-2xl p-5">
      <h3 className="text-lg font-semibold">Applicant Tracking System</h3>
      <p className="mb-4 text-sm text-slate-600">Drag-and-drop pipeline is modeled in the recruiter store slice.</p>
      <div className="space-y-3">
        {candidates.map((candidate) => (
          <article key={candidate.name} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">{candidate.name}</h4>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-brand-indigo">AI {candidate.score}</span>
            </div>
            <p className="mt-1 text-sm text-slate-600">Stage: {candidate.stage}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
