import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ApplicationTracker } from "@/components/student/application-tracker";

const nav = [
  { label: "Overview", href: "/dashboard/student" },
  { label: "Applications", href: "/dashboard/student#applications" },
  { label: "AI Tests", href: "/dashboard/student#tests" },
  { label: "Mentorship", href: "/dashboard/student#mentorship" }
];

export default function StudentDashboardPage() {
  return (
    <DashboardShell
      title="Student Dashboard"
      description="Track applications, run AI screenings, and improve through guided feedback."
      nav={nav}
    >
      <ApplicationTracker />
    </DashboardShell>
  );
}
