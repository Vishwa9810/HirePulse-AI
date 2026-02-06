import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ATSOverview } from "@/components/recruiter/ats-overview";

const nav = [
  { label: "Overview", href: "/dashboard/recruiter" },
  { label: "Listings", href: "/dashboard/recruiter#listings" },
  { label: "Interviews", href: "/dashboard/recruiter#interviews" },
  { label: "Offers", href: "/dashboard/recruiter#offers" }
];

export default function RecruiterDashboardPage() {
  return (
    <DashboardShell
      title="Recruiter Dashboard"
      description="Manage listings, track candidates, and generate AI-backed hiring reviews."
      nav={nav}
    >
      <ATSOverview />
    </DashboardShell>
  );
}
