"use client";

import React, { useState } from "react";
import { updateUserSettings, deleteUserAccount } from "@/app/actions/user";
import { logoutUser } from "@/app/actions/auth";
import { useRouter } from "next/navigation";
import CustomSelect from "@/components/CustomSelect";
import {
  User,
  Gear,
  Shield,
  Notebook,
  GraduationCap,
  LinkSimple,
  Eye,
  Bell,
  Palette,
  Certificate,
  Trash,
  CheckCircle,
  ShieldWarning,
  Trophy,
  Flame,
  Camera,
  Star,
  Spinner,
  Lock,
  Target,
} from "@phosphor-icons/react";

interface SettingsContainerProps {
  initialUser: any;
  certCount: number;
}

export default function SettingsContainer({ initialUser, certCount }: SettingsContainerProps) {
  const router = useRouter();

  const [avatarUrl, setAvatarUrl] = useState(initialUser.profile?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(initialUser.name || "Candidate")}`);

  // Unified Form state
  const [personal, setPersonal] = useState({
    fullName: initialUser.name || "",
    username: initialUser.profile?.personal?.username || "",
    displayName: initialUser.profile?.personal?.displayName || "",
    gender: initialUser.profile?.personal?.gender || "",
    dob: initialUser.profile?.personal?.dob || "",
    email: initialUser.email || "",
    phone: initialUser.profile?.personal?.phone || "",
    country: initialUser.profile?.personal?.country || "",
    state: initialUser.profile?.personal?.state || "",
    city: initialUser.profile?.personal?.city || "",
    pincode: initialUser.profile?.personal?.pincode || "",
    timezone: initialUser.profile?.personal?.timezone || "UTC",
    language: initialUser.profile?.personal?.language || "English",
  });

  const [education, setEducation] = useState({
    status: initialUser.profile?.education?.status || "Student",
    qualification: initialUser.profile?.education?.qualification || "",
    college: initialUser.profile?.education?.college || "",
    company: initialUser.profile?.education?.company || "",
    gradYear: initialUser.profile?.education?.gradYear || "",
    experience: initialUser.profile?.education?.experience || "",
  });

  const [learning, setLearning] = useState({
    skillLevel: initialUser.profile?.learning?.skillLevel || "Intermediate",
    domains: initialUser.profile?.learning?.domains || ["JavaScript", "TypeScript"],
    weeklyGoal: initialUser.profile?.learning?.weeklyGoal || "3 Hours",
  });

  const [career, setCareer] = useState({
    desiredRole: initialUser.profile?.career?.desiredRole || "Frontend Developer",
    industry: initialUser.profile?.career?.industry || "Product Company",
  });

  const [socials, setSocials] = useState({
    linkedin: initialUser.profile?.socials?.linkedin || "",
    github: initialUser.profile?.socials?.github || "",
    portfolio: initialUser.profile?.socials?.portfolio || "",
    twitter: initialUser.profile?.socials?.twitter || "",
    youtube: initialUser.profile?.socials?.youtube || "",
    instagram: initialUser.profile?.socials?.instagram || "",
  });

  const [privacy, setPrivacy] = useState({
    publicProfile: initialUser.profile?.privacy?.publicProfile ?? true,
    showCerts: initialUser.profile?.privacy?.showCerts ?? true,
    showAchievements: initialUser.profile?.privacy?.showAchievements ?? true,
    showXp: initialUser.profile?.privacy?.showXp ?? true,
    showRank: initialUser.profile?.privacy?.showRank ?? true,
    hideEmail: initialUser.profile?.privacy?.hideEmail ?? false,
    hidePhone: initialUser.profile?.privacy?.hidePhone ?? true,
    searchVisibility: initialUser.profile?.privacy?.searchVisibility ?? true,
  });

  const [notifications, setNotifications] = useState({
    emailReminders: initialUser.profile?.notifications?.emailReminders ?? true,
    emailCerts: initialUser.profile?.notifications?.emailCerts ?? true,
    emailProgress: initialUser.profile?.notifications?.emailProgress ?? true,
    emailAlerts: initialUser.profile?.notifications?.emailAlerts ?? true,
    emailLeaderboard: initialUser.profile?.notifications?.emailLeaderboard ?? false,
    emailXp: initialUser.profile?.notifications?.emailXp ?? true,
    emailAchievements: initialUser.profile?.notifications?.emailAchievements ?? true,
    pushAlerts: initialUser.profile?.notifications?.pushAlerts ?? true,
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [appearance, setAppearance] = useState({
    theme: initialUser.profile?.appearance?.theme || "Light",
    reduceMotion: initialUser.profile?.appearance?.reduceMotion ?? false,
    compactLayout: initialUser.profile?.appearance?.compactLayout ?? false,
    fontSize: initialUser.profile?.appearance?.fontSize || "Medium",
  });

  const [certPreferences, setCertPreferences] = useState({
    displayName: initialUser.profile?.certPreferences?.displayName || initialUser.name || "",
    language: initialUser.profile?.certPreferences?.language || "English",
    autoDownload: initialUser.profile?.certPreferences?.autoDownload ?? false,
    enableEmail: initialUser.profile?.certPreferences?.enableEmail ?? true,
    showVerification: initialUser.profile?.certPreferences?.showVerification ?? true,
  });

  // Action status states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Compute profile completion percentage
  const getProfileCompletion = () => {
    let filled = 0;
    let total = 0;

    // Check personal fields
    const personalFields = [personal.fullName, personal.username, personal.displayName, personal.phone, personal.city, personal.country];
    personalFields.forEach(f => {
      total++;
      if (f && f.trim() !== "") filled++;
    });

    // Check education
    const eduFields = [education.qualification, education.college];
    eduFields.forEach(f => {
      total++;
      if (f && f.trim() !== "") filled++;
    });

    // Check socials
    const socialFields = [socials.linkedin, socials.github, socials.portfolio];
    socialFields.forEach(f => {
      total++;
      if (f && f.trim() !== "") filled++;
    });

    return Math.round((filled / total) * 100);
  };

  const completionPct = getProfileCompletion();

  const handleSaveSection = async (section: string) => {
    setSuccess(null);
    setError(null);

    if (section === "security" && security.newPassword) {
      if (security.newPassword.length < 8) {
        setError("New password must be at least 8 characters.");
        return;
      }
      if (security.newPassword !== security.confirmPassword) {
        setError("Confirm password must match the new password.");
        return;
      }
    }

    setLoading(true);
    const res = await updateUserSettings({
      personal,
      avatarUrl,
      education,
      learning,
      career,
      socials,
      privacy,
      notifications,
      appearance,
      certPreferences,
      security: security.newPassword ? { newPassword: security.newPassword } : undefined,
    });

    if (res?.error) {
      setError(res.error);
    } else {
      setSuccess(`${section.charAt(0).toUpperCase() + section.slice(1)} settings updated successfully!`);
      setSecurity({ currentPassword: "", newPassword: "", confirmPassword: "" });
    }
    setLoading(false);
  };

  const handleDeleteAccount = async () => {
    const confirm = window.confirm("WARNING: Are you absolutely sure you want to permanently delete your account? This action is irreversible.");
    if (confirm) {
      setLoading(true);
      const res = await deleteUserAccount();
      if (res?.error) {
        setError(res.error);
        setLoading(false);
      } else {
        await logoutUser();
        router.push("/");
        router.refresh();
      }
    }
  };

  const domainsList = [
    "Artificial Intelligence",
    "Machine Learning",
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "SQL",
    "MongoDB",
    "Cloud Computing",
    "Docker",
    "Cybersecurity",
    "Data Science",
    "Prompt Engineering",
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 relative z-10">
      
      {/* Dynamic Status Alerts */}
      {success && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-success text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200 sticky top-20 z-30 shadow-md">
          <CheckCircle size={16} weight="fill" />
          <span>{success}</span>
        </div>
      )}
      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200 sticky top-20 z-30 shadow-md">
          <ShieldWarning size={16} weight="fill" />
          <span>{error}</span>
        </div>
      )}

      {/* SECTION 1: PROFILE SUMMARY & PROGRESS BAR CARD */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-border-dark">
          <div className="flex flex-col items-center gap-2.5">
            <img
              src={avatarUrl}
              alt={personal.fullName}
              className="w-24 h-24 rounded-3xl object-cover border border-border-dark"
            />
          </div>
          
          <div className="flex-1 space-y-4 text-left">
            <div className="space-y-1">
              <h3 className="font-heading font-extrabold text-2xl text-neutral-900 uppercase">
                {personal.fullName}
              </h3>
              <p className="text-xs text-muted">@{personal.username || "candidate"}</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold uppercase text-muted block">Choose Profile Image</label>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix",
                  "https://api.dicebear.com/7.x/adventurer/svg?seed=Aneka",
                  "https://api.dicebear.com/7.x/avataaars/svg?seed=Jack",
                  "https://api.dicebear.com/7.x/avataaars/svg?seed=Lily",
                  "https://api.dicebear.com/7.x/bottts/svg?seed=Buster",
                  "https://api.dicebear.com/7.x/pixel-art/svg?seed=Kiki",
                  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(personal.fullName)}`
                ].map(url => (
                  <button
                    type="button"
                    key={url}
                    onClick={() => {
                      setAvatarUrl(url);
                    }}
                    className={`w-9 h-9 rounded-xl overflow-hidden border transition-all cursor-pointer hover:border-accent ${
                      avatarUrl === url ? "border-accent ring-2 ring-accent/20" : "border-border-dark"
                    }`}
                  >
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <input
                type="text"
                value={avatarUrl}
                onChange={(e) => {
                  setAvatarUrl(e.target.value);
                }}
                placeholder="Or paste custom image URL..."
                className="w-full px-3 py-1.5 text-xs rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
              />
            </div>
          </div>
        </div>

        {/* Profile Completion Widget percentage progress indicator */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-neutral-900">
            <span>Profile Completion</span>
            <span className="font-mono text-accent">{completionPct}%</span>
          </div>
          
          <div className="bg-surface rounded-full h-3 border border-border-dark overflow-hidden">
            <div
              className="bg-accent h-full rounded-full transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            ></div>
          </div>

          {completionPct < 100 ? (
            <p className="text-[11px] text-muted leading-relaxed">
              ⚠️ Complete all fields below to unlock personalized recommendations and receive a one-time <span className="font-mono font-bold text-accent">+50 XP</span> reward.
            </p>
          ) : (
            <p className="text-[11px] text-success font-semibold flex items-center gap-1 leading-relaxed">
              <CheckCircle size={14} weight="fill" /> Profile is 100% complete! XP rewards issued.
            </p>
          )}
        </div>
      </div>

      {/* SECTION 2: PERSONAL INFORMATION FORM */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Notebook size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Personal Information
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Full Name</label>
            <input
              type="text"
              value={personal.fullName}
              onChange={(e) => setPersonal({ ...personal, fullName: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Username</label>
            <input
              type="text"
              value={personal.username}
              onChange={(e) => setPersonal({ ...personal, username: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Display Name</label>
            <input
              type="text"
              value={personal.displayName}
              onChange={(e) => setPersonal({ ...personal, displayName: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Gender</label>
            <CustomSelect
              value={personal.gender}
              onChange={(val) => setPersonal({ ...personal, gender: val })}
              options={["Male", "Female", "Other"]}
              placeholder="Select Gender"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Date of Birth</label>
            <input
              type="date"
              value={personal.dob}
              onChange={(e) => setPersonal({ ...personal, dob: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Phone Number</label>
            <input
              type="text"
              value={personal.phone}
              onChange={(e) => setPersonal({ ...personal, phone: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Country</label>
            <input
              type="text"
              value={personal.country}
              onChange={(e) => setPersonal({ ...personal, country: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">City</label>
            <input
              type="text"
              value={personal.city}
              onChange={(e) => setPersonal({ ...personal, city: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("personal")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm flex items-center gap-1.5"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Personal Info"}
          </button>
          <button
            type="button"
            onClick={() => setPersonal({
              fullName: initialUser.name || "",
              username: initialUser.profile?.personal?.username || "",
              displayName: initialUser.profile?.personal?.displayName || "",
              gender: initialUser.profile?.personal?.gender || "",
              dob: initialUser.profile?.personal?.dob || "",
              email: initialUser.email || "",
              phone: initialUser.profile?.personal?.phone || "",
              country: initialUser.profile?.personal?.country || "",
              state: initialUser.profile?.personal?.state || "",
              city: initialUser.profile?.personal?.city || "",
              pincode: initialUser.profile?.personal?.pincode || "",
              timezone: initialUser.profile?.personal?.timezone || "UTC",
              language: initialUser.profile?.personal?.language || "English",
            })}
            className="px-6 py-2.5 rounded-xl bg-surface border border-border-dark text-neutral-900 font-bold text-xs hover:bg-card transition-colors uppercase tracking-wider"
          >
            Reset
          </button>
        </div>
      </div>

      {/* SECTION 3: EDUCATION & BACKGROUND */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <GraduationCap size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Education & Qualification
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Current Status</label>
            <CustomSelect
              value={education.status}
              onChange={(val) => setEducation({ ...education, status: val })}
              options={["Student", "Working Professional", "Freelancer", "Entrepreneur", "Job Seeker"]}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Highest Qualification</label>
            <input
              type="text"
              value={education.qualification}
              onChange={(e) => setEducation({ ...education, qualification: e.target.value })}
              placeholder="e.g. Bachelor of Technology"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">College / University</label>
            <input
              type="text"
              list="colleges"
              value={education.college}
              onChange={(e) => setEducation({ ...education, college: e.target.value })}
              placeholder="Select or type your University..."
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent font-medium text-neutral-900"
            />
            <datalist id="colleges">
              <option value="Shoolini University" />
              <option value="Amity University" />
              <option value="Lovely Professional University (LPU)" />
              <option value="Delhi University (DU)" />
              <option value="Chandigarh University" />
              <option value="Chitkara University" />
              <option value="IIT Delhi" />
              <option value="IIT Bombay" />
              <option value="IIT Madras" />
              <option value="VIT University" />
              <option value="BITS Pilani" />
              <option value="Manipal Academy" />
              <option value="Stanford University" />
              <option value="Harvard University" />
              <option value="MIT" />
              <option value="Oxford University" />
            </datalist>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Company / Work Place (Optional)</label>
            <input
              type="text"
              value={education.company}
              onChange={(e) => setEducation({ ...education, company: e.target.value })}
              placeholder="e.g. Stripe, or type 'None' / 'Job Seeker'"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent font-medium text-neutral-900"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("education")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Education"}
          </button>
        </div>
      </div>

      {/* SECTION 4: LEARNING PREFERENCES */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Gear size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Learning Preferences
          </h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Skill Level Preference</label>
            <div className="flex gap-3">
              {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLearning({ ...learning, skillLevel: lvl })}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase border transition-colors cursor-pointer ${
                    learning.skillLevel === lvl
                      ? "bg-accent border-accent text-white"
                      : "bg-surface border-border-dark text-muted hover:border-accent/40"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="text-xs font-mono font-bold uppercase text-muted block">Interested Domains</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {domainsList.map((domain) => {
                const isSelected = learning.domains.includes(domain);
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => {
                      const next = isSelected
                        ? learning.domains.filter((d: string) => d !== domain)
                        : [...learning.domains, domain];
                      setLearning({ ...learning, domains: next });
                    }}
                    className={`px-3 py-2 rounded-xl border text-[11px] font-semibold text-left transition-colors cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-accent/5 border-accent text-accent"
                        : "bg-surface border-border-dark text-neutral-900 hover:border-accent/40"
                    }`}
                  >
                    <span>{domain}</span>
                    <div
                      className={`w-3.5 h-3.5 rounded border transition-colors ${
                        isSelected ? "bg-accent border-accent" : "border-border-dark"
                      }`}
                    ></div>
                  </button>
                );
              })}
            </div>

            {/* Custom skill adder */}
            <div className="space-y-2 pt-3">
              <label className="text-[10px] font-mono font-bold uppercase text-muted block">Add Custom Skill / Domain</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Next.js, Rust, Kubernetes (press enter or click add)"
                  id="custom-skill-input"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const val = e.currentTarget.value.trim();
                      if (val && !learning.domains.includes(val)) {
                        setLearning({ ...learning, domains: [...learning.domains, val] });
                        e.currentTarget.value = "";
                      }
                    }
                  }}
                  className="flex-1 px-4 py-2 text-xs rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("custom-skill-input") as HTMLInputElement;
                    const val = el?.value.trim();
                    if (val && !learning.domains.includes(val)) {
                      setLearning({ ...learning, domains: [...learning.domains, val] });
                      el.value = "";
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors"
                >
                  Add
                </button>
              </div>

              {/* Render custom tags list */}
              {learning.domains.filter((d: string) => !domainsList.includes(d)).length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {learning.domains.filter((d: string) => !domainsList.includes(d)).map((customDom: string) => (
                    <span
                      key={customDom}
                      className="px-2.5 py-1 rounded-lg bg-accent/10 border border-accent/25 text-[10px] font-bold text-accent flex items-center gap-1.5"
                    >
                      <span>{customDom}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setLearning({ ...learning, domains: learning.domains.filter((d: string) => d !== customDom) });
                        }}
                        className="text-accent hover:text-neutral-900 font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-mono font-bold uppercase text-muted">Weekly Goal Commitment</label>
            <CustomSelect
              value={learning.weeklyGoal}
              onChange={(val) => setLearning({ ...learning, weeklyGoal: val })}
              options={[
                { label: "1 Hour / week", value: "1 Hour" },
                { label: "3 Hours / week", value: "3 Hours" },
                { label: "5 Hours / week", value: "5 Hours" },
                { label: "10 Hours / week", value: "10 Hours" },
                { label: "20+ Hours / week", value: "20+ Hours" }
              ]}
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("preferences")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Preferences"}
          </button>
        </div>
      </div>

      {/* SECTION 5: CAREER GOALS */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Target size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Career Goals
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-mono font-bold uppercase text-muted">Desired Role</label>
            <input
              type="text"
              list="career-roles"
              value={career.desiredRole}
              onChange={(e) => setCareer({ ...career, desiredRole: e.target.value })}
              placeholder="Select or type desired role..."
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent font-medium text-neutral-900"
            />
            <datalist id="career-roles">
              <option value="Frontend Developer" />
              <option value="Backend Developer" />
              <option value="Full Stack Developer" />
              <option value="AI Engineer" />
              <option value="ML Engineer" />
              <option value="DevOps Engineer" />
              <option value="Data Scientist" />
              <option value="UI/UX Designer" />
              <option value="Product Manager" />
              <option value="QA Automation Engineer" />
            </datalist>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Preferred Industry Type</label>
            <CustomSelect
              value={career.industry}
              onChange={(val) => setCareer({ ...career, industry: val })}
              options={[
                { label: "Early Startup", value: "Startup" },
                { label: "Mid-market Product Company", value: "Product Company" },
                { label: "Global MNC", value: "MNC" },
                { label: "Government / Public Sector", value: "Government" },
                { label: "Freelance", value: "Freelance" }
              ]}
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("career")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Goals"}
          </button>
        </div>
      </div>

      {/* SECTION 6: SOCIAL LINKS */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <LinkSimple size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Social Links
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">LinkedIn URL</label>
            <input
              type="text"
              value={socials.linkedin}
              onChange={(e) => setSocials({ ...socials, linkedin: e.target.value })}
              placeholder="https://linkedin.com/in/username"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">GitHub URL</label>
            <input
              type="text"
              value={socials.github}
              onChange={(e) => setSocials({ ...socials, github: e.target.value })}
              placeholder="https://github.com/username"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Portfolio Website</label>
            <input
              type="text"
              value={socials.portfolio}
              onChange={(e) => setSocials({ ...socials, portfolio: e.target.value })}
              placeholder="https://myportfolio.com"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Twitter / X URL</label>
            <input
              type="text"
              value={socials.twitter}
              onChange={(e) => setSocials({ ...socials, twitter: e.target.value })}
              placeholder="https://twitter.com/username"
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("socials")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Socials"}
          </button>
        </div>
      </div>

      {/* SECTION 7: PRIVACY */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Eye size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Privacy Policies
          </h3>
        </div>

        <div className="divide-y divide-border-dark text-xs">
          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h5 className="font-bold text-neutral-900">Public Profile Visible</h5>
              <p className="text-[10px] text-muted mt-0.5">Let anyone view your XP levels and achievements.</p>
            </div>
            <button
              type="button"
              onClick={() => setPrivacy({ ...privacy, publicProfile: !privacy.publicProfile })}
              className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                privacy.publicProfile ? "bg-accent" : "bg-surface border border-border-dark"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  privacy.publicProfile ? "right-1" : "left-1"
                }`}
              ></div>
            </button>
          </div>

          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h5 className="font-bold text-neutral-900">Show Certificates</h5>
              <p className="text-[10px] text-muted mt-0.5">Allow recruiters to discover your issued certificate list.</p>
            </div>
            <button
              type="button"
              onClick={() => setPrivacy({ ...privacy, showCerts: !privacy.showCerts })}
              className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                privacy.showCerts ? "bg-accent" : "bg-surface border border-border-dark"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  privacy.showCerts ? "right-1" : "left-1"
                }`}
              ></div>
            </button>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("privacy")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Privacy"}
          </button>
        </div>
      </div>

      {/* SECTION 8: NOTIFICATIONS */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Bell size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Notifications Settings
          </h3>
        </div>

        <div className="divide-y divide-border-dark text-xs">
          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h5 className="font-bold text-neutral-900">Evaluation Reminders</h5>
              <p className="text-[10px] text-muted mt-0.5">Weekly notifications reminding you of seasonal quest deadlines.</p>
            </div>
            <button
              type="button"
              onClick={() => setNotifications({ ...notifications, emailReminders: !notifications.emailReminders })}
              className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                notifications.emailReminders ? "bg-accent" : "bg-surface border border-border-dark"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  notifications.emailReminders ? "right-1" : "left-1"
                }`}
              ></div>
            </button>
          </div>

          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h5 className="font-bold text-neutral-900">Certificate Issuance Alert</h5>
              <p className="text-[10px] text-muted mt-0.5">Immediate notifications when an official certificate document is generated.</p>
            </div>
            <button
              type="button"
              onClick={() => setNotifications({ ...notifications, emailCerts: !notifications.emailCerts })}
              className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                notifications.emailCerts ? "bg-accent" : "bg-surface border border-border-dark"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  notifications.emailCerts ? "right-1" : "left-1"
                }`}
              ></div>
            </button>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("notifications")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Notifications"}
          </button>
        </div>
      </div>

      {/* SECTION 9: SECURITY & PASSWORDS */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Lock size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Security & Passwords
          </h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Current Password</label>
            <input
              type="password"
              value={security.currentPassword}
              onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
              className="w-full max-w-sm px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">New Password</label>
            <input
              type="password"
              value={security.newPassword}
              onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
              className="w-full max-w-sm px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Confirm New Password</label>
            <input
              type="password"
              value={security.confirmPassword}
              onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
              className="w-full max-w-sm px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent font-mono"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("security")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Security"}
          </button>
        </div>
      </div>

      {/* SECTION 10: APPEARANCE */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Palette size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Appearance & Theme
          </h3>
        </div>

        <div className="space-y-4 text-xs font-bold">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Select Theme</label>
            <div className="flex gap-3">
              {["Light", "Dark", "System"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setAppearance({ ...appearance, theme: t })}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase border transition-colors cursor-pointer ${
                    appearance.theme === t
                      ? "bg-accent border-accent text-white"
                      : "bg-surface border-border-dark text-muted hover:border-accent/40"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-border-dark">
            <div>
              <h5 className="font-bold text-neutral-900">Reduce Motion</h5>
              <p className="text-[10px] text-muted font-normal mt-0.5">Disable page hover transitions for low power devices.</p>
            </div>
            <button
              type="button"
              onClick={() => setAppearance({ ...appearance, reduceMotion: !appearance.reduceMotion })}
              className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${
                appearance.reduceMotion ? "bg-accent" : "bg-surface border border-border-dark"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                  appearance.reduceMotion ? "right-1" : "left-1"
                }`}
              ></div>
            </button>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("appearance")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Appearance"}
          </button>
        </div>
      </div>

      {/* SECTION 11: CERTIFICATE PREFERENCES */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-border-dark pb-4">
          <Certificate size={20} className="text-accent" />
          <h3 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            Certificate Preferences
          </h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Display Name on Certificates</label>
            <input
              type="text"
              value={certPreferences.displayName}
              onChange={(e) => setCertPreferences({ ...certPreferences, displayName: e.target.value })}
              className="w-full max-w-sm px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase text-muted">Certificate Language</label>
            <CustomSelect
              value={certPreferences.language}
              onChange={(val) => setCertPreferences({ ...certPreferences, language: val })}
              options={[
                { label: "English", value: "English" },
                { label: "Spanish / Español", value: "Spanish" },
                { label: "French / Français", value: "French" }
              ]}
            />
          </div>

          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-800 text-xs font-medium space-y-1 leading-relaxed">
            <p className="font-bold flex items-center gap-1">⚠️ Important Warning</p>
            <p>
              Changing your display name will only affect certificates issued in the future. Already generated credentials cannot be modified once written to the blockchain ledger.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => handleSaveSection("certPreferences")}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer shadow-glow-sm"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : "Save Cert Preferences"}
          </button>
        </div>
      </div>

      {/* SECTION 12: DELETE ACCOUNT (DANGER ZONE) */}
      <div className="bg-card border border-danger/25 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-danger/15 pb-4">
          <Trash size={20} className="text-danger" />
          <h3 className="font-heading font-extrabold text-lg text-danger uppercase">
            Danger Zone - Delete Account
          </h3>
        </div>
        
        <p className="text-xs text-muted leading-relaxed">
          Permanently delete your YuktiLabs candidate account, proctored history logs, and all generated digital credentials. This action is irreversible.
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleDeleteAccount}
            disabled={loading}
            className="px-6 py-3 rounded-2xl bg-danger text-white font-bold text-xs hover:bg-danger/90 transition-colors uppercase tracking-wider cursor-pointer flex items-center gap-1.5"
          >
            {loading ? <Spinner size={14} className="animate-spin" /> : <Trash size={16} />}
            <span>Delete My Account Permanently</span>
          </button>
        </div>
      </div>

    </div>
  );
}
