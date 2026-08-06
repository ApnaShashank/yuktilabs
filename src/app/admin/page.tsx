import React from "react";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import AdminContainer from "@/components/AdminContainer";

export const metadata = {
  title: "Admin Console — YuktiLabs",
  description: "YuktiLabs administrator dashboard. Manage users, certificates, and platform analytics.",
};

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-dark py-12 px-4 sm:px-6 lg:px-8 text-left">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-neutral-900 transition-colors uppercase font-mono"
            >
              <ArrowLeft size={14} /> Back to Dashboard
            </Link>
            <h1 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">
              Admin Console
            </h1>
          </div>
          
          <div className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/25 text-purple-600 text-xs font-mono font-bold uppercase">
            System Administrator
          </div>
        </div>

        <AdminContainer />

      </div>
    </main>
  );
}
