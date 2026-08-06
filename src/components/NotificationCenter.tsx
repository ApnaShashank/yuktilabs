"use client";

import React, { useState, useEffect, useRef } from "react";
import { Bell, Check, Spinner } from "@phosphor-icons/react";
import { getNotificationsAction, markNotificationAsReadAction } from "@/app/actions/admin";

export default function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const data = await getNotificationsAction();
      setNotifications(data);
    } catch (err) {
      console.error("Failed to load user notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();

    // Refresh notifications every 60 seconds
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkAsRead = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await markNotificationAsReadAction(id);
    fetchNotifications();
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => {
          setOpen(!open);
          if (!open) fetchNotifications();
        }}
        className="relative flex items-center justify-center p-2 rounded-full bg-surface border border-border-dark text-neutral-900 hover:text-accent hover:border-accent/40 transition-colors focus:outline-none cursor-pointer"
        aria-label="View notifications center"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-accent text-[9px] font-mono font-bold text-white flex items-center justify-center border border-dark animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2.5 w-80 bg-white border border-border-dark rounded-2xl p-4 shadow-xl z-50 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-border-dark">
            <h4 className="text-xs font-heading font-extrabold text-neutral-900 uppercase">Alerts Center</h4>
            {loading && <Spinner size={12} className="animate-spin text-accent" />}
          </div>

          <div className="max-h-64 overflow-y-auto divide-y divide-border-dark/60 pt-2 space-y-2">
            {notifications.map((n) => (
              <div
                key={n._id}
                className={`py-2 text-left space-y-1 transition-colors ${!n.read ? "bg-accent/5 p-2 rounded-xl" : ""}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h5 className={`text-xs font-bold leading-tight ${!n.read ? "text-accent" : "text-neutral-900"}`}>
                    {n.title}
                  </h5>
                  {!n.read && (
                    <button
                      onClick={(e) => handleMarkAsRead(n._id, e)}
                      className="p-1 rounded-md text-muted hover:text-success hover:bg-success/5 transition-colors shrink-0"
                      title="Mark as read"
                    >
                      <Check size={12} weight="bold" />
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-muted leading-relaxed font-medium">
                  {n.message}
                </p>
                <span className="text-[8px] font-mono text-muted block">
                  {new Date(n.timestamp).toLocaleString()}
                </span>
              </div>
            ))}

            {notifications.length === 0 && (
              <div className="py-8 text-center space-y-1.5">
                <span className="text-xl block">📬</span>
                <p className="text-xs text-muted font-bold">All caught up!</p>
                <p className="text-[10px] text-muted">You have no active system notifications.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
