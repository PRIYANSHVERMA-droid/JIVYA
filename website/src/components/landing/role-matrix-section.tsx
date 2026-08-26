import * as React from "react";
import { Reveal } from "@/components/motion/reveal";
import { InteractiveRolePreview } from "@/components/motion/interactive-role-preview";

export function RoleMatrixSection() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-bold uppercase tracking-wider text-clinical-700">
              Role-Aware Healthcare Experiences
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Explore JIVYYA Tailored By User Role
            </p>
            <p className="text-sm text-slate-600 mt-3">
              One unified authentication system dynamically adapts the workspace based on your verified role.
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={200}>
          <InteractiveRolePreview />
        </Reveal>
      </div>
    </section>
  );
}
