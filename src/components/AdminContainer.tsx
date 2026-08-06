"use client";

import React, { useState, useEffect } from "react";
import {
  SquaresFour,
  Users as UsersIcon,
  Certificate as CertIcon,
  Gear,
  ListBullets,
  FileText,
  Tag,
  ChartBar,
  File,
  Bell,
  Sliders,
  Terminal,
  ArrowRight,
  Plus,
  Trash,
  CheckCircle,
  XCircle,
  Copy,
  MagnifyingGlass,
  ArrowSquareOut
} from "@phosphor-icons/react";
import {
  getAdminStatsAction,
  getAdminUsersAction,
  updateUserRoleAction,
  getAdminAssessmentsAction,
  saveAssessmentAction,
  deleteAssessmentAction,
  getAdminQuestionsAction,
  saveQuestionAction,
  deleteQuestionAction,
  duplicateQuestionAction,
  getAdminCategoriesAction,
  saveCategoryAction,
  deleteCategoryAction,
  sendBroadcastNotificationAction
} from "@/app/actions/admin";

export default function AdminContainer() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [assessments, setAssessments] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Forms editing states
  const [editingAssessment, setEditingAssessment] = useState<any>(null);
  const [editingQuestion, setEditingQuestion] = useState<any>(null);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [notificationForm, setNotificationForm] = useState({ title: "", message: "", targetEmail: "" });
  
  // Search & filters
  const [userSearch, setUserSearch] = useState("");
  const [questionSearch, setQuestionSearch] = useState("");
  const [selectedQuestionAssess, setSelectedQuestionAssess] = useState("");
  const [selectedQuestionType, setSelectedQuestionType] = useState("");

  const refreshData = async () => {
    setLoading(true);
    try {
      const [s, u, a, q, c] = await Promise.all([
        getAdminStatsAction(),
        getAdminUsersAction(),
        getAdminAssessmentsAction(),
        getAdminQuestionsAction(),
        getAdminCategoriesAction()
      ]);
      setStats(s);
      setUsers(u);
      setAssessments(a);
      setQuestions(q);
      setCategories(c);
    } catch (err) {
      console.error("Failed to load admin workspace data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleRoleChange = async (userId: string, newRole: string) => {
    await updateUserRoleAction(userId, newRole);
    refreshData();
  };

  const handleSaveAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveAssessmentAction(editingAssessment);
    setEditingAssessment(null);
    refreshData();
  };

  const handleDeleteAssessment = async (id: string) => {
    if (confirm("Are you sure you want to delete this assessment configuration?")) {
      await deleteAssessmentAction(id);
      refreshData();
    }
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    // Prepare options string array
    if (typeof editingQuestion.options === "string") {
      editingQuestion.options = (editingQuestion.options as string)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    await saveQuestionAction(editingQuestion);
    setEditingQuestion(null);
    refreshData();
  };

  const handleDeleteQuestion = async (id: string) => {
    if (confirm("Delete this question?")) {
      await deleteQuestionAction(id);
      refreshData();
    }
  };

  const handleDuplicateQuestion = async (id: string) => {
    await duplicateQuestionAction(id);
    refreshData();
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveCategoryAction(editingCategory);
    setEditingCategory(null);
    refreshData();
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm("Delete this category?")) {
      await deleteCategoryAction(id);
      refreshData();
    }
  };

  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendBroadcastNotificationAction(notificationForm.title, notificationForm.message, notificationForm.targetEmail);
    alert("Notification sent successfully!");
    setNotificationForm({ title: "", message: "", targetEmail: "" });
    refreshData();
  };

  // Nav item list definition
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <SquaresFour size={18} /> },
    { id: "users", label: "Users", icon: <UsersIcon size={18} /> },
    { id: "certificates", label: "Certificates", icon: <CertIcon size={18} /> },
    { id: "categories", label: "Categories", icon: <Tag size={18} /> },
    { id: "assessments", label: "Assessments Settings", icon: <Gear size={18} /> },
    { id: "questions", label: "Question Bank", icon: <ListBullets size={18} /> },
    { id: "analytics", label: "Analytics", icon: <ChartBar size={18} /> },
    { id: "reports", label: "Reports", icon: <File size={18} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
    { id: "logs", label: "System Logs", icon: <Terminal size={18} /> }
  ];

  if (loading && !stats) {
    return (
      <div className="min-h-125 flex items-center justify-center animate-pulse">
        <p className="text-sm font-mono text-muted uppercase tracking-wider">Loading admin panel settings...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8 text-left max-w-7xl mx-auto items-stretch min-h-150 pb-12">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-card border border-border-dark rounded-3xl p-4 shrink-0 h-fit space-y-2">
        <div className="px-3 py-2 border-b border-border-dark mb-4">
          <span className="text-[10px] font-mono font-bold text-muted uppercase">Admin Menu</span>
        </div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === item.id
                ? "bg-accent text-white shadow-glow-xs"
                : "text-muted hover:text-neutral-900 hover:bg-surface border border-transparent hover:border-border-dark"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </aside>

      {/* Main Workspace Panels */}
      <main className="flex-1 min-w-0">
        
        {/* PANEL: DASHBOARD OVERVIEW */}
        {activeTab === "dashboard" && stats && (
          <div className="space-y-6">
            <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Dashboard Metrics</h2>
            
            {/* Stat Counters Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Registered Users", val: stats.totalUsers },
                { label: "Certs Issued", val: stats.totalCerts },
                { label: "Attempts Complete", val: stats.totalAttempts },
                { label: "Average Score", val: `${stats.avgScore}%` }
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border-dark rounded-2xl p-4">
                  <span className="text-[9px] font-mono font-bold text-muted uppercase block">{s.label}</span>
                  <h3 className="font-heading font-extrabold text-2xl text-neutral-900 mt-1">{s.val}</h3>
                </div>
              ))}
            </div>

            {/* Performance charts rates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-4">
                <h4 className="font-heading font-bold text-sm text-neutral-900 uppercase">System Pass Thresholds</h4>
                <div className="space-y-3 pt-2">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-neutral-800 mb-1">
                      <span>Pass Rate</span>
                      <span className="text-success">{stats.passRate}%</span>
                    </div>
                    <div className="h-2 bg-surface rounded-full overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: `${stats.passRate}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-neutral-800 mb-1">
                      <span>Fail Rate</span>
                      <span className="text-danger">{stats.failRate}%</span>
                    </div>
                    <div className="h-2 bg-surface rounded-full overflow-hidden">
                      <div className="h-full bg-danger rounded-full" style={{ width: `${stats.failRate}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Popular Search keywords */}
              <div className="bg-card border border-border-dark rounded-3xl p-6">
                <h4 className="font-heading font-bold text-sm text-neutral-900 uppercase mb-3">Popular Search Queries</h4>
                <div className="flex flex-wrap gap-2 pt-2">
                  {stats.popularSearches.map((s: any) => (
                    <span key={s._id} className="px-3 py-1 rounded-xl bg-surface border border-border-dark text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                      <span>&quot;{s._id}&quot;</span>
                      <span className="text-[10px] text-muted font-mono font-normal">x{s.count}</span>
                    </span>
                  ))}
                  {stats.popularSearches.length === 0 && (
                    <p className="text-xs text-muted">No search queries logged yet.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Popular Categories clicked */}
            <div className="bg-card border border-border-dark rounded-3xl p-6">
              <h4 className="font-heading font-bold text-sm text-neutral-900 uppercase mb-4">Popular Categories Clicked</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stats.popularCats.map((c: any) => (
                  <div key={c._id} className="flex items-center justify-between p-3 bg-surface border border-border-dark rounded-2xl">
                    <span className="text-xs font-bold text-neutral-900 uppercase">{c._id}</span>
                    <span className="text-xs font-mono font-bold text-accent">{c.count} Clicks</span>
                  </div>
                ))}
                {stats.popularCats.length === 0 && (
                  <p className="text-xs text-muted col-span-2">No category metrics tracked yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PANEL: USERS LIST */}
        {activeTab === "users" && (
          <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Registered Candidates</h2>
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search by name/email..."
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
                />
                <MagnifyingGlass size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-neutral-800">
                <thead>
                  <tr className="bg-surface border-b border-border-dark text-[10px] font-mono uppercase font-bold text-muted">
                    <th className="p-3">Candidate</th>
                    <th className="p-3">Role</th>
                    <th className="p-3 text-right">XP Points</th>
                    <th className="p-3 text-right">Settings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark">
                  {users
                    .filter((u) =>
                      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
                      u.email.toLowerCase().includes(userSearch.toLowerCase())
                    )
                    .map((user) => (
                      <tr key={user._id}>
                        <td className="p-3 flex items-center gap-3">
                          <img src={user.profile?.avatarUrl} alt="" className="w-8 h-8 rounded-lg object-cover" />
                          <div>
                            <p className="font-bold text-neutral-900">{user.name}</p>
                            <p className="text-[10px] font-mono text-muted">{user.email}</p>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold uppercase ${
                            user.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-neutral-100 text-neutral-700"
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="p-3 text-right font-mono font-bold text-accent">{user.profile?.xp || 0} XP</td>
                        <td className="p-3 text-right">
                          <select
                            value={user.role}
                            onChange={(e) => handleRoleChange(user._id, e.target.value)}
                            className="px-2 py-1 text-[10px] rounded border border-border-dark bg-surface focus:outline-none font-bold"
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PANEL: CERTIFICATES (ASSESSMENTS CONFIG CRUD) */}
        {activeTab === "certificates" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Certificate Evaluations</h2>
              <button
                onClick={() => setEditingAssessment({
                  title: "",
                  description: "",
                  category: "HTML",
                  difficulty: "Intermediate",
                  duration: 1200,
                  passingMarks: 70,
                  xpReward: 250,
                  badgeReward: "",
                  published: true,
                  comingSoon: false,
                  attemptsAllowed: 3,
                  retryDelay: 24,
                  randomQuestions: true,
                  randomOptions: true,
                  negativeMarking: false,
                  autoSubmit: true,
                  fullscreenRequired: true,
                  copyProtection: true,
                  tabSwitchLimit: 3
                })}
                className="px-4 py-2 rounded-xl bg-accent text-white font-extrabold text-xs flex items-center gap-1.5 hover:bg-accent-hover transition-colors"
              >
                <Plus size={14} weight="bold" />
                <span>Create Certificate</span>
              </button>
            </div>

            {/* Editing Form Overlay */}
            {editingAssessment && (
              <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-4 animate-in fade-in duration-200">
                <h3 className="font-heading font-extrabold text-base text-neutral-900 uppercase">
                  {editingAssessment._id ? "Edit Assessment Configuration" : "New Certificate Program"}
                </h3>
                <form onSubmit={handleSaveAssessment} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Title</label>
                    <input
                      type="text"
                      required
                      value={editingAssessment.title}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, title: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Slug</label>
                    <input
                      type="text"
                      placeholder="e.g. html-css (leave blank to auto-generate)"
                      value={editingAssessment.slug || ""}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, slug: e.target.value })}
                      disabled={!!editingAssessment._id}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Category</label>
                    <select
                      value={editingAssessment.category}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-medium"
                    >
                      {categories.map((c) => (
                        <option key={c._id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Difficulty</label>
                    <select
                      value={editingAssessment.difficulty}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, difficulty: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-medium"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="All Levels">All Levels</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Duration (seconds)</label>
                    <input
                      type="number"
                      required
                      value={editingAssessment.duration}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, duration: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Passing Marks (%)</label>
                    <input
                      type="number"
                      required
                      value={editingAssessment.passingMarks}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, passingMarks: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">XP Reward</label>
                    <input
                      type="number"
                      required
                      value={editingAssessment.xpReward}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, xpReward: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Badge Reward Code</label>
                    <input
                      type="text"
                      placeholder="e.g. first-cert"
                      value={editingAssessment.badgeReward || ""}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, badgeReward: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2 space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Description</label>
                    <textarea
                      required
                      rows={2}
                      value={editingAssessment.description}
                      onChange={(e) => setEditingAssessment({ ...editingAssessment, description: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="flex gap-4 items-center">
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingAssessment.published}
                        onChange={(e) => setEditingAssessment({ ...editingAssessment, published: e.target.checked })}
                      />
                      <span>Published (Enable)</span>
                    </label>
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingAssessment.comingSoon}
                        onChange={(e) => setEditingAssessment({ ...editingAssessment, comingSoon: e.target.checked })}
                      />
                      <span>Coming Soon</span>
                    </label>
                  </div>
                  <div className="col-span-1 md:col-span-2 flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingAssessment(null)}
                      className="px-4 py-2.5 rounded-xl border border-border-dark text-neutral-900 font-bold text-xs bg-surface hover:bg-card transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-colors"
                    >
                      Save Configuration
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* List Table */}
            <div className="bg-card border border-border-dark rounded-3xl overflow-hidden divide-y divide-border-dark">
              {assessments.map((item) => (
                <div key={item._id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-heading font-extrabold text-neutral-900 uppercase">{item.title}</h4>
                      <span className={`px-2 py-0.5 rounded font-mono text-[8px] font-bold uppercase ${
                        item.published ? "bg-success/10 text-success" : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {item.published ? "Published" : "Disabled"}
                      </span>
                      {item.comingSoon && (
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 font-mono text-[8px] font-bold uppercase">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-muted font-mono uppercase font-bold">Slug: {item.slug} | Category: {item.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingAssessment(item)}
                      className="px-3 py-1.5 rounded-lg bg-surface border border-border-dark hover:border-accent/40 font-bold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteAssessment(item._id)}
                      className="p-1.5 rounded-lg border border-danger/20 text-danger bg-danger/5 hover:bg-danger/10"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PANEL: CERTIFICATE CATEGORIES MANAGEMENT */}
        {activeTab === "categories" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Categories Index</h2>
              <button
                onClick={() => setEditingCategory({ name: "", type: "languages", desc: "" })}
                className="px-4 py-2 rounded-xl bg-accent text-white font-extrabold text-xs flex items-center gap-1.5 hover:bg-accent-hover transition-colors"
              >
                <Plus size={14} weight="bold" />
                <span>Create Category</span>
              </button>
            </div>

            {editingCategory && (
              <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-4 animate-in fade-in duration-200">
                <h3 className="font-heading font-extrabold text-base text-neutral-900 uppercase">
                  {editingCategory._id ? "Edit Category Details" : "New Certificate Category"}
                </h3>
                <form onSubmit={handleSaveCategory} className="space-y-4 max-w-lg">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Category Name</label>
                    <input
                      type="text"
                      required
                      value={editingCategory.name}
                      onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Group Class</label>
                    <select
                      value={editingCategory.type}
                      onChange={(e) => setEditingCategory({ ...editingCategory, type: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-bold"
                    >
                      <option value="languages">Languages & Tech</option>
                      <option value="developer">Developer Career Path</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Description</label>
                    <textarea
                      rows={2}
                      value={editingCategory.desc || ""}
                      onChange={(e) => setEditingCategory({ ...editingCategory, desc: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="flex gap-2 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingCategory(null)}
                      className="px-4 py-2.5 rounded-xl border border-border-dark text-neutral-900 font-bold text-xs bg-surface hover:bg-card"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover"
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-card border border-border-dark rounded-3xl overflow-hidden divide-y divide-border-dark max-w-3xl">
              {categories.map((c) => (
                <div key={c._id} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <h5 className="font-bold text-neutral-900 uppercase">{c.name}</h5>
                    <p className="text-[10px] text-muted leading-relaxed max-w-md">{c.desc}</p>
                    <span className="px-1.5 py-0.5 rounded bg-surface border border-border-dark text-[8px] font-mono font-bold uppercase text-neutral-700 mt-1 inline-block">
                      {c.type}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingCategory(c)}
                      className="px-3 py-1 bg-surface border border-border-dark rounded font-bold hover:border-accent/40"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(c._id)}
                      className="p-1 rounded text-danger hover:bg-danger/5"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PANEL: FINE-GRAINED ASSESSMENT SETTINGS */}
        {activeTab === "assessments" && (
          <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-6">
            <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Assessment Engines Configuration</h2>
            <p className="text-xs text-muted -mt-4 leading-relaxed">
              Global defaults and proctor parameters applied to all online candidates evaluations test scopes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold text-muted uppercase border-b border-border-dark pb-2">Proctored Security Features</h4>
                <div className="space-y-3 text-xs font-bold text-neutral-800">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked />
                    <span>Enforce Fullscreen Required Mode</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked />
                    <span>Enable Clipboard/Copy Protection Blockers</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked />
                    <span>Auto-Submit on Tab Window Switch Limits</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked />
                    <span>Negative Marking Calculation (Score Penalties)</span>
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold text-muted uppercase border-b border-border-dark pb-2">Questions Delivery Controls</h4>
                <div className="space-y-3 text-xs font-bold text-neutral-800">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked />
                    <span>Randomize Questions Selection Order</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked />
                    <span>Randomize Options Choices Layout Sequence</span>
                  </label>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-xs text-muted font-normal">Global Attempts Allowed:</span>
                    <input type="number" defaultValue={3} className="w-16 px-2 py-1 border border-border-dark bg-surface text-center rounded text-xs focus:outline-none" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted font-normal">Cooldown Time (Hours):</span>
                    <input type="number" defaultValue={24} className="w-16 px-2 py-1 border border-border-dark bg-surface text-center rounded text-xs focus:outline-none" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-4 border-t border-border-dark">
              <button
                onClick={() => alert("Settings saved globally.")}
                className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-all"
              >
                Save Engine Defaults
              </button>
            </div>
          </div>
        )}

        {/* PANEL: QUESTION BANK CRUD */}
        {activeTab === "questions" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Evaluation Question Bank</h2>
              <button
                onClick={() => setEditingQuestion({
                  assessmentSlug: assessments[0]?.slug || "html-css",
                  category: "HTML",
                  type: "single-choice",
                  prompt: "",
                  options: "",
                  correctAnswer: "",
                  difficulty: "easy",
                  enabled: true,
                  weight: 1
                })}
                className="px-4 py-2 rounded-xl bg-accent text-white font-extrabold text-xs flex items-center gap-1.5 hover:bg-accent-hover transition-colors"
              >
                <Plus size={14} weight="bold" />
                <span>Create Question</span>
              </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 bg-card border border-border-dark p-4 rounded-3xl items-center">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={questionSearch}
                  onChange={(e) => setQuestionSearch(e.target.value)}
                  placeholder="Search questions prompts..."
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-surface border border-border-dark focus:outline-none focus:border-accent"
                />
                <MagnifyingGlass size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              </div>
              <select
                value={selectedQuestionAssess}
                onChange={(e) => setSelectedQuestionAssess(e.target.value)}
                className="px-3 py-2 text-xs border border-border-dark bg-surface focus:outline-none rounded-xl font-medium"
              >
                <option value="">All Assessments</option>
                {assessments.map((a) => (
                  <option key={a._id} value={a.slug}>{a.title}</option>
                ))}
              </select>
            </div>

            {/* Editing Form Overlay */}
            {editingQuestion && (
              <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-4 animate-in fade-in duration-200">
                <h3 className="font-heading font-extrabold text-base text-neutral-900 uppercase">
                  {editingQuestion._id ? "Edit Question" : "New Question configuration"}
                </h3>
                <form onSubmit={handleSaveQuestion} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold uppercase text-muted">Assessment Track</label>
                      <select
                        value={editingQuestion.assessmentSlug}
                        onChange={(e) => setEditingQuestion({ ...editingQuestion, assessmentSlug: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-medium"
                      >
                        {assessments.map((a) => (
                          <option key={a._id} value={a.slug}>{a.title}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold uppercase text-muted">Topic Category</label>
                      <select
                        value={editingQuestion.category}
                        onChange={(e) => setEditingQuestion({ ...editingQuestion, category: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-medium"
                      >
                        {categories.map((c) => (
                          <option key={c._id} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold uppercase text-muted">Type Format</label>
                      <select
                        value={editingQuestion.type}
                        onChange={(e) => setEditingQuestion({ ...editingQuestion, type: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-medium"
                      >
                        <option value="single-choice">Single Choice (MCQ)</option>
                        <option value="true-false">True / False</option>
                        <option value="fill-in-blank">Fill in the Blank</option>
                        <option value="written">Written Scenario Question</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold uppercase text-muted">Difficulty</label>
                      <select
                        value={editingQuestion.difficulty}
                        onChange={(e) => setEditingQuestion({ ...editingQuestion, difficulty: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-medium"
                      >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Question prompt</label>
                    <textarea
                      required
                      rows={2}
                      value={editingQuestion.prompt}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, prompt: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  {editingQuestion.type !== "fill-in-blank" && editingQuestion.type !== "written" && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-bold uppercase text-muted">Choices Options (Comma separated list)</label>
                      <input
                        type="text"
                        placeholder="e.g. Option A, Option B, Option C, Option D"
                        value={Array.isArray(editingQuestion.options) ? editingQuestion.options.join(", ") : editingQuestion.options}
                        onChange={(e) => setEditingQuestion({ ...editingQuestion, options: e.target.value })}
                        className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                      />
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-bold uppercase text-muted">Correct Answer string</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter the exact correct value..."
                      value={editingQuestion.correctAnswer}
                      onChange={(e) => setEditingQuestion({ ...editingQuestion, correctAnswer: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingQuestion(null)}
                      className="px-4 py-2.5 rounded-xl border border-border-dark text-neutral-900 font-bold text-xs bg-surface"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover"
                    >
                      Save Question
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* List Table */}
            <div className="bg-card border border-border-dark rounded-3xl overflow-hidden divide-y divide-border-dark">
              {questions
                .filter((q) => !selectedQuestionAssess || q.assessmentSlug === selectedQuestionAssess)
                .filter((q) => q.prompt.toLowerCase().includes(questionSearch.toLowerCase()))
                .map((q) => (
                  <div key={q._id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded bg-surface border border-border-dark text-[8px] font-mono font-bold uppercase">
                          {q.assessmentSlug}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-orange-50 text-accent text-[8px] font-mono font-bold uppercase">
                          {q.category}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 text-[8px] font-mono font-bold uppercase">
                          {q.type}
                        </span>
                      </div>
                      <p className="font-bold text-neutral-900 text-sm leading-snug">{q.prompt}</p>
                      <p className="text-[10px] text-success font-semibold">Answer: {q.correctAnswer}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleDuplicateQuestion(q._id)}
                        title="Duplicate Question"
                        className="p-1.5 rounded-lg border border-border-dark bg-surface hover:text-accent hover:border-accent/40"
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        onClick={() => setEditingQuestion(q)}
                        className="px-3 py-1.5 rounded-lg bg-surface border border-border-dark hover:border-accent/40 font-bold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteQuestion(q._id)}
                        className="p-1.5 rounded-lg border border-danger/20 text-danger bg-danger/5 hover:bg-danger/10"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* PANEL: ANALYTICS */}
        {activeTab === "analytics" && stats && (
          <div className="space-y-6">
            <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Analytics Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-3">
                <h4 className="font-heading font-bold text-sm text-neutral-900 uppercase">Daily Platform Traffic</h4>
                <p className="text-xs text-muted leading-relaxed">
                  Real-time analytics monitor users sessions registration trends.
                </p>
                <div className="h-40 bg-surface border border-border-dark rounded-2xl flex items-end justify-between p-4 font-mono text-[9px] text-muted">
                  {[20, 35, 45, 30, 55, 75, 90, 85, 110, 130].map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 w-6">
                      <div className="w-full bg-accent rounded-t-sm transition-all" style={{ height: `${(h / 140) * 100}px` }} />
                      <span>Day {i+1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-4">
                <h4 className="font-heading font-bold text-sm text-neutral-900 uppercase">Popular Search Keywords Analytics</h4>
                <div className="space-y-2.5">
                  {stats.popularSearches.map((s: any, idx: number) => (
                    <div key={s._id} className="flex items-center justify-between text-xs">
                      <span className="text-neutral-800 font-bold">{idx+1}. &quot;{s._id}&quot;</span>
                      <span className="text-muted font-mono">{s.count} requests</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PANEL: REPORTS */}
        {activeTab === "reports" && stats && (
          <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-6">
            <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Platform Reports</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-surface border border-border-dark rounded-2xl">
                <span className="text-[10px] font-mono font-bold text-muted uppercase">Pass Rate</span>
                <p className="font-heading font-extrabold text-2xl text-success mt-1">{stats.passRate}%</p>
              </div>
              <div className="p-4 bg-surface border border-border-dark rounded-2xl">
                <span className="text-[10px] font-mono font-bold text-muted uppercase">Fail Rate</span>
                <p className="font-heading font-extrabold text-2xl text-danger mt-1">{stats.failRate}%</p>
              </div>
              <div className="p-4 bg-surface border border-border-dark rounded-2xl">
                <span className="text-[10px] font-mono font-bold text-muted uppercase">Average score</span>
                <p className="font-heading font-extrabold text-2xl text-neutral-900 mt-1">{stats.avgScore}%</p>
              </div>
            </div>
            <div className="border-t border-border-dark pt-4">
              <h4 className="font-heading font-bold text-sm text-neutral-900 uppercase mb-3">Recent Performance Overview</h4>
              <p className="text-xs text-muted leading-relaxed">
                Platform-wide proctored exam attempts pass margins reflect user base competencies across active stacks.
              </p>
            </div>
          </div>
        )}

        {/* PANEL: BROADCAST SYSTEM NOTIFICATIONS */}
        {activeTab === "notifications" && (
          <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-6">
            <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Broadcast Alerts Composer</h2>
            <p className="text-xs text-muted -mt-4">Send in-app notifications directly to all or specific candidates.</p>
            <form onSubmit={handleSendNotification} className="space-y-4 max-w-lg pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-muted">Alert Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Scheduled Platform Maintenance"
                  value={notificationForm.title}
                  onChange={(e) => setNotificationForm({ ...notificationForm, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-muted">Target Candidate Email (Leave blank for broadcast to all)</label>
                <input
                  type="text"
                  placeholder="e.g. candidate@domain.com"
                  value={notificationForm.targetEmail}
                  onChange={(e) => setNotificationForm({ ...notificationForm, targetEmail: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase text-muted">Message Alert Content</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Type the message body here..."
                  value={notificationForm.message}
                  onChange={(e) => setNotificationForm({ ...notificationForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-border-dark bg-surface text-xs focus:outline-none"
                />
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider"
                >
                  Dispatch Notification
                </button>
              </div>
            </form>
          </div>
        )}

        {/* PANEL: SYSTEM SETTINGS */}
        {activeTab === "settings" && (
          <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-6">
            <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">System settings</h2>
            <div className="space-y-4 text-xs font-bold text-neutral-800">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" />
                <span>Enable Maintenance Safe Lock Mode</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked />
                <span>Allow New Candidate Registrations</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked />
                <span>Enable ImageKit CDN caching</span>
              </label>
            </div>
            <div className="flex justify-end pt-4 border-t border-border-dark">
              <button
                onClick={() => alert("Settings saved.")}
                className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-all"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* PANEL: LOGS */}
        {activeTab === "logs" && stats && (
          <div className="bg-card border border-border-dark rounded-3xl p-6 space-y-6">
            <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">Platform Activity Logs</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-neutral-800">
                <thead>
                  <tr className="bg-surface border-b border-border-dark text-[10px] font-mono uppercase font-bold text-muted">
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">User</th>
                    <th className="p-3">Event Action</th>
                    <th className="p-3">Details Meta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark">
                  {stats.recentLogs.map((log: any) => (
                    <tr key={log._id} className="font-mono text-[10px]">
                      <td className="p-3 text-muted">{new Date(log.timestamp).toLocaleString()}</td>
                      <td className="p-3 font-bold text-neutral-900">{log.email || "Guest"}</td>
                      <td className="p-3"><span className="px-1.5 py-0.5 rounded bg-surface border border-border-dark text-neutral-800 uppercase font-bold">{log.eventName}</span></td>
                      <td className="p-3 truncate max-w-xs">{JSON.stringify(log.metadata)}</td>
                    </tr>
                  ))}
                  {stats.recentLogs.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-4 text-center text-muted font-normal">No activity logs recorded.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
