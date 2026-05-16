"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconInvitations,
  IconOverview,
  IconPayments,
  IconSettings,
  IconSubmissions,
  IconTemplates,
} from "./icons";

const navItems = [
  { href: "/overview", label: "Overview", icon: IconOverview },
  { href: "/submissions", label: "User Submissions", icon: IconSubmissions },
  { href: "/invitations", label: "Active Invitations", icon: IconInvitations },
  { href: "/templates", label: "Template Management", icon: IconTemplates },
  { href: "/payments", label: "Payments", icon: IconPayments },
  { href: "/settings", label: "Settings", icon: IconSettings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/submissions") {
      return pathname === href || pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="flex w-[240px] shrink-0 flex-col bg-[#1a1d21] text-[#9ca3af]">
      <div className="flex h-[60px] items-center gap-2.5 border-b border-white/[0.06] px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#10b981]/15">
          <span className="text-sm font-bold tracking-tight text-[#34d399]">E</span>
        </div>
        <div>
          <p className="text-[13px] font-semibold tracking-tight text-white">E-Undang.co</p>
          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6b7280]">
            Admin Console
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-4">
        {navItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${
                active
                  ? "bg-white/[0.08] text-white"
                  : "text-[#9ca3af] hover:bg-white/[0.04] hover:text-[#e5e7eb]"
              }`}
            >
              <Icon
                className={`h-[18px] w-[18px] shrink-0 ${
                  active ? "text-[#34d399]" : "text-[#6b7280] group-hover:text-[#9ca3af]"
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.06] px-5 py-4">
        <p className="text-[11px] leading-relaxed text-[#6b7280]">Internal ops · v1.2</p>
      </div>
    </aside>
  );
}
