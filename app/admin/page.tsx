import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export const metadata: Metadata = {
  title: "Admin",
  description: "Admin dashboard for contact inquiries and job applications.",
};

export default function AdminPage() {
  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Admin</p>
        <h1 className="heading-display mt-3 text-5xl md:text-6xl">Submissions Dashboard</h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted md:text-base">
          Sign in with admin credentials to view contact inquiries and career applications.
        </p>
      </SectionWrapper>

      <SectionWrapper>
        <AdminDashboard />
      </SectionWrapper>
    </div>
  );
}
