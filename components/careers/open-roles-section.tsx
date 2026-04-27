"use client";

import { useMemo, useState } from "react";
import { JobCard } from "@/components/cards/job-card";
import { JobApplicationForm } from "@/components/careers/job-application-form";
import type { CareerRole } from "@/lib/site-data";

type OpenRolesSectionProps = {
  roles: CareerRole[];
};

export function OpenRolesSection({ roles }: OpenRolesSectionProps) {
  const [openRole, setOpenRole] = useState<string>(roles[0]?.title ?? "");
  const [activeRoleForForm, setActiveRoleForForm] = useState<string>(roles[0]?.title ?? "");

  const roleMap = useMemo(() => {
    const map = new Map<string, CareerRole>();
    for (const role of roles) map.set(role.title, role);
    return map;
  }, [roles]);

  return (
    <div className="space-y-4">
      {roles.map((role) => {
        const isOpen = openRole === role.title;
        const roleDetails = roleMap.get(role.title);

        return (
          <JobCard
            key={role.title}
            role={role}
            open={isOpen}
            onToggle={() => setOpenRole((prev) => (prev === role.title ? "" : role.title))}
            onApply={() => {
              setOpenRole(role.title);
              setActiveRoleForForm(role.title);
            }}
          >
            {roleDetails ? (
              <div className="space-y-5">
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-text-muted">Responsibilities</p>
                    <ul className="mt-2 space-y-2 text-sm text-text-muted">
                      {roleDetails.responsibilities.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-text-muted">Required Skills</p>
                    <ul className="mt-2 space-y-2 text-sm text-text-muted">
                      {roleDetails.requiredSkills.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-text-muted">Nice to Have</p>
                    <ul className="mt-2 space-y-2 text-sm text-text-muted">
                      {roleDetails.niceToHave.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-accent">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-black/20 p-4">
                  <p className="mb-3 text-sm text-text-muted">Application Form</p>
                  <JobApplicationForm key={activeRoleForForm} roles={roles} selectedRole={activeRoleForForm} />
                </div>
              </div>
            ) : null}
          </JobCard>
        );
      })}
    </div>
  );
}
