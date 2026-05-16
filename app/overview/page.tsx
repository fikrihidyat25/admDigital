import Link from "next/link";
import AdminHeader from "../components/AdminHeader";
import StatCards from "../components/StatCards";

const recentActivity = [
  { couple: "Budi & Riri", action: "Link dipublish", time: "2 jam lalu" },
  { couple: "Andi & Siti", action: "Form di-submit, perlu review", time: "5 jam lalu" },
  { couple: "Hendra & Lina", action: "Upload foto galeri (3/12)", time: "Kemarin" },
  { couple: "Raka & Maya", action: "RSVP: 47 tamu konfirmasi", time: "Kemarin" },
];

export default function OverviewPage() {
  return (
    <>
      <AdminHeader title="Overview" subtitle="Ringkasan operasional hari ini" />
      <main className="flex-1 overflow-y-auto p-8">
        <StatCards />
        <div className="mt-8 grid grid-cols-2 gap-5">
          <section className="rounded-xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <h2 className="text-[14px] font-semibold text-[#1a1d21]">Aktivitas Terbaru</h2>
            <ul className="mt-4 space-y-3">
              {recentActivity.map((item) => (
                <li
                  key={`${item.couple}-${item.action}`}
                  className="flex items-start justify-between gap-4 border-b border-[#f0f1f3] pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="text-[13px] font-medium text-[#374151]">{item.couple}</p>
                    <p className="mt-0.5 text-[12px] text-[#9ca3af]">{item.action}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#9ca3af]">{item.time}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <h2 className="text-[14px] font-semibold text-[#1a1d21]">Quick Actions</h2>
            <div className="mt-4 space-y-2">
              <Link
                href="/submissions"
                className="flex items-center justify-between rounded-lg bg-[#f4f5f6] px-4 py-3 text-[13px] font-medium text-[#374151] transition hover:bg-[#e8eaed]"
              >
                Review User Submissions
                <span className="rounded-full bg-[#fffbeb] px-2 py-0.5 text-[11px] font-semibold text-[#b45309]">
                  18 pending
                </span>
              </Link>
              <button
                type="button"
                className="w-full rounded-lg bg-[#f4f5f6] px-4 py-3 text-left text-[13px] font-medium text-[#374151] transition hover:bg-[#e8eaed]"
              >
                Export Data CSV
              </button>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
