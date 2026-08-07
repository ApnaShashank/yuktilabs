"use client";

import React, { useState, useEffect } from "react";
import { registerUser, loginWithGoogleAction } from "@/app/actions/auth";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, GithubLogo, GoogleLogo, ArrowRight, Spinner } from "@phosphor-icons/react";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async (response: any) => {
    setError(null);
    setLoading(true);
    try {
      const res = await loginWithGoogleAction(response.credential);
      if (res?.error) {
        setError(res.error);
        setLoading(false);
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during Google Sign-in.");
      setLoading(false);
    }
  };

  useEffect(() => {
    // Inject Google Identity Services client script
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    script.onload = () => {
      const g = (window as any).google;
      if (g) {
        g.accounts.id.initialize({
          client_id: "327790112628-fr4ur7jd2dnim02lumn3h7m55bh189i7.apps.googleusercontent.com",
          callback: handleGoogleSignIn,
        });

        g.accounts.id.renderButton(
          document.getElementById("google-signup-btn"),
          { theme: "outline", size: "large", width: 384, text: "signup_with" }
        );
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await registerUser(formData);

    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <main className="min-h-screen bg-dark bg-grid-pattern flex flex-col items-center justify-center p-4 relative">
      {/* Background soft glowing blur blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-card rounded-3xl border border-border-dark p-8 sm:p-10 relative z-10 shadow-2xl space-y-8"
      >
        {/* Brand Logo Header */}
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
              Create an account
            </h2>
            <p className="text-xs text-muted">
              Start speed duels. Earn cryptographic credentials.
            </p>
          </div>
        </div>

        {/* Error notification banner */}
        {error && (
          <div className="p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-xs font-semibold text-center animate-in fade-in duration-200">
            {error}
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="e.g. Alexander Rivera"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted" htmlFor="email">
              Email Address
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

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="Min. 8 characters"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent font-mono"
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
              <>
                <span>Sign Up</span>
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Social Authentication */}
        <div className="space-y-4">
          <div className="relative flex items-center justify-center">
            <div className="border-t border-border-dark w-full"></div>
            <span className="absolute bg-card px-3 text-[10px] font-mono uppercase text-muted">
              Or join with
            </span>
          </div>

          <div className="space-y-3 flex flex-col items-center w-full">
            {/* Google Sign-in Official Button Container */}
            <div id="google-signup-btn" className="w-full flex justify-center overflow-hidden rounded-xl"></div>

            <button
              type="button"
              onClick={() => alert("GitHub authentication is not configured. Please use Google or Email/Password.")}
              className="w-full py-2.5 rounded-xl border border-border-dark bg-surface text-neutral-900 font-bold text-xs flex items-center justify-center gap-2 hover:border-accent/40 hover:bg-card transition-all cursor-pointer"
            >
              <GithubLogo size={16} />
              <span>Continue with GitHub</span>
            </button>
          </div>
        </div>

        {/* Sign In Link Footer */}
        <p className="text-xs text-muted text-center pt-2">
          Already have an account?{" "}
          <a href="/login" className="font-bold text-accent hover:underline">
            Login here
          </a>
        </p>
      </motion.div>
    </main>
  );
}
