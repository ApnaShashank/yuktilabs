"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface MobileBottomNavProps {
  items: NavItem[];
}

export default function MobileBottomNav({ items }: MobileBottomNavProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border-dark flex items-center justify-around px-2 py-1 z-40 shadow-lg">
      {items.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-bold transition-colors ${
              active ? "text-accent" : "text-muted hover:text-neutral-900"
            }`}
          >
            <div className={active ? "text-accent" : "text-muted"}>
              {item.icon}
            </div>
            <span className="mt-0.5 scale-90">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
