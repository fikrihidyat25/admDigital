import AdminHeader from "../components/AdminHeader";

const liveInvitations = [
  { couple: "Budi & Riri", url: "e-undang.co/budi-riri", views: 1240, rsvp: 89 },
  { couple: "Raka & Maya", url: "e-undang.co/raka-maya", views: 892, rsvp: 47 },
  { couple: "Gilang & Anisa", url: "e-undang.co/gilang-anisa", views: 2103, rsvp: 156 },
];

export default function InvitationsPage() {
  return (
    <>
      <AdminHeader title="Active Invitations" subtitle="Undangan yang sedang live" />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#f0f1f3] bg-[#fafbfc]">
                {["Pasangan", "URL", "Page Views", "RSVP"].map((col) => (
                  <th
                    key={col}
                    className="px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9ca3af]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f1f3]">
              {liveInvitations.map((inv) => (
                <tr key={inv.url} className="hover:bg-[#fafbfc]">
                  <td className="px-6 py-4 text-[13px] font-semibold text-[#1a1d21]">
                    {inv.couple}
                  </td>
                  <td className="px-6 py-4 text-[13px] text-[#10b981]">{inv.url}</td>
                  <td className="px-6 py-4 text-[13px] tabular-nums text-[#374151]">
                    {inv.views.toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4 text-[13px] tabular-nums text-[#374151]">
                    {inv.rsvp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
