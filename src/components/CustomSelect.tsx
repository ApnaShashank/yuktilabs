"use client";

import React, { useState, useRef, useEffect } from "react";
import { CaretDown } from "@phosphor-icons/react";

interface Option {
  label: string;
  value: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (val: string) => void;
  options: (string | Option)[];
  placeholder?: string;
}

export default function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select Option",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Format options normalized to Option objects
  const normalizedOptions: Option[] = options.map((opt) => {
    if (typeof opt === "string") {
      return { label: opt, value: opt };
    }
    return opt;
  });

  const selectedOpt = normalizedOptions.find((opt) => opt.value === value);
  const displayLabel = selectedOpt ? selectedOpt.label : placeholder;

  return (
    <div className="relative w-full text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-2.5 text-sm rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent hover:border-accent/40 transition-colors cursor-pointer"
      >
        <span className={selectedOpt ? "text-neutral-900 font-medium" : "text-muted font-normal"}>
          {displayLabel}
        </span>
        <CaretDown size={14} className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 mt-1.5 w-full bg-white border border-border-dark rounded-xl py-1.5 shadow-lg z-30 max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-150">
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-accent/10 text-accent font-bold"
                    : "text-neutral-800 hover:bg-surface hover:text-neutral-900"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
