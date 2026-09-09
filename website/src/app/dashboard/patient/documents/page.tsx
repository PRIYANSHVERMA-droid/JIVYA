import { currentUser } from "@clerk/nextjs/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { DocumentLibrary } from "@/components/patient/documents/DocumentLibrary";
import { getStoredPatientDocuments, deleteStoredPatientDocument } from "@/data/mock";

export const dynamic = "force-dynamic";

export default async function PatientDocumentsPage() {
  const user = await currentUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress || "patient@jivyya.com";
  const patientName = user?.firstName
    ? `${user.firstName} ${user.lastName || ""}`.trim()
    : (userEmail.split("@")[0] || "Patient");

  return (
    <DashboardShell role="patient" userEmail={userEmail}>
      <div className="space-y-6">
        {/* Top Breadcrumb navigation */}
        <div className="flex items-center justify-between">
          <a
            href="/dashboard/patient"
            className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary hover:text-brand-600 active:text-brand-700 active:scale-[0.98] transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            <span>Back to My Health Home</span>
          </a>
        </div>

        {/* Page Header Banner */}
        <div className="p-6 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-800 rounded-3xl text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-2">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              My Documents
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Medical Document Library
            </h1>
            <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl">
              All your uploaded medical documents in one place. Search, filter, and organize your health records.
            </p>
          </div>
        </div>

        <DocumentLibrary
          documents={getStoredPatientDocuments()}
          onDocumentClick={(doc) => {
            window.location.href = `/dashboard/patient/documents/${doc.id}`;
          }}
          onDocumentDelete={(doc) => {
            deleteStoredPatientDocument(doc.id);
            window.location.reload();
          }}
        />
      </div>
    </DashboardShell>
  );
}