"use client";

import React, { useState } from "react";
import { requestPasswordReset } from "@/app/actions/auth";
import { motion } from "framer-motion";
import { ArrowLeft, EnvelopeOpen, Spinner } from "@phosphor-icons/react";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await requestPasswordReset(formData);

    setSuccessMsg(res?.success || null);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-dark bg-grid-pattern flex flex-col items-center justify-center p-4 relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-card rounded-3xl border border-border-dark p-8 sm:p-10 relative z-10 shadow-2xl space-y-6"
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <a href="/" className="relative flex items-center h-16 w-36 overflow-hidden">
            <img
              src="/full-logo.png"
              alt="YuktiLabs Logo"
              className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain"
            />
          </a>
          <div>
            <h2 className="font-heading font-extrabold text-2xl text-neutral-900 uppercase">
              Reset Password
            </h2>
            <p className="text-xs text-muted">
              Enter your email and we'll send a password recovery link.
            </p>
          </div>
        </div>

        {successMsg ? (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-2xl bg-success/15 border border-success/30 flex items-center justify-center text-success mx-auto">
              <EnvelopeOpen size={32} />
            </div>
            <p className="text-sm text-neutral-800 leading-relaxed">
              {successMsg}
            </p>
            <a
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
            >
              <ArrowLeft size={14} /> Back to Login
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase text-muted" htmlFor="email">
                Registered Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="e.g. alex@example.com"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 group cursor-pointer"
            >
              {loading ? (
                <Spinner size={16} className="animate-spin text-white" />
              ) : (
                <span>Send Reset Link</span>
              )}
            </button>

            <div className="text-center pt-2">
              <a
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
              >
                <ArrowLeft size={14} /> Back to Login
              </a>
            </div>
          </form>
        )}
      </motion.div>
    </main>
  );
}
