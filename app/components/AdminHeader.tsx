"use client";

import { useState, useRef, useEffect } from "react";
import { IconBell, IconChevronDown } from "./icons";

type AdminHeaderProps = {
  title: string;
  subtitle?: string;
};

export default function AdminHeader({ title, subtitle }: AdminHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="flex h-[60px] shrink-0 items-center justify-between border-b border-[#e8eaed] bg-white px-8">
      <div>
        <h1 className="text-[15px] font-semibold tracking-tight text-[#1a1d21]">{title}</h1>
        {subtitle && <p className="mt-0.5 text-[12px] text-[#6b7280]">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-[#6b7280] transition hover:bg-[#f4f5f6] hover:text-[#374151]"
          aria-label="Notifikasi"
        >
          <IconBell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#10b981]" />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2.5 rounded-lg py-1.5 pl-2 pr-2.5 transition hover:bg-[#f4f5f6]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#374151] text-[12px] font-semibold text-white">
              A
            </div>
            <span className="text-[13px] font-medium text-[#374151]">Admin</span>
            <IconChevronDown
              className={`h-3.5 w-3.5 text-[#9ca3af] transition ${menuOpen ? "rotate-180" : ""}`}
            />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-50 mt-1 w-48 rounded-lg border border-[#e8eaed] bg-white py-1 shadow-lg shadow-black/5">
              <button
                type="button"
                className="w-full px-4 py-2 text-left text-[13px] text-[#374151] hover:bg-[#f4f5f6]"
              >
                Profil Akun
              </button>
              <button
                type="button"
                className="w-full px-4 py-2 text-left text-[13px] text-[#374151] hover:bg-[#f4f5f6]"
              >
                Log Aktivitas
              </button>
              <hr className="my-1 border-[#e8eaed]" />
              <button
                type="button"
                className="w-full px-4 py-2 text-left text-[13px] text-[#dc2626] hover:bg-[#fef2f2]"
              >
                Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
