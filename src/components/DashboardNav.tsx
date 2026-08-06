"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface NavItem {
  label: string;
  href: string;
}

interface DashboardNavProps {
  items: NavItem[];
}

export default function DashboardNav({ items }: DashboardNavProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <nav className="hidden md:flex items-center justify-center space-x-1.5">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
            isActive(item.href)
              ? "bg-accent text-white shadow-glow-xs"
              : "text-muted hover:text-neutral-900 hover:bg-surface border border-transparent hover:border-border-dark"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
