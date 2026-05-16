import { IconExternal, IconSearch } from "./icons";

type RowStatus = "published" | "review" | "draft" | "incomplete";

type Submission = {
  id: string;
  couple: string;
  email: string;
  eventDate: string;
  customUrl: string;
  template: string;
  completion: number;
  status: RowStatus;
  statusLabel: string;
  registeredAt: string;
};

const submissions: Submission[] = [
  {
    id: "sub-001",
    couple: "Budi & Riri",
    email: "budi.riri@gmail.com",
    eventDate: "14 Jun 2026",
    customUrl: "e-undang.co/budi-riri",
    template: "Rustic Vineyard",
    completion: 85,
    status: "published",
    statusLabel: "Published",
    registeredAt: "3 Mei 2026",
  },
  {
    id: "sub-002",
    couple: "Andi & Siti",
    email: "andi.siti@yahoo.com",
    eventDate: "22 Agu 2026",
    customUrl: "e-undang.co/andi-siti",
    template: "Urban Chic",
    completion: 62,
    status: "review",
    statusLabel: "Review Needed",
    registeredAt: "8 Mei 2026",
  },
  {
    id: "sub-003",
    couple: "Dimas & Putri",
    email: "dimasputri@outlook.com",
    eventDate: "5 Okt 2026",
    customUrl: "e-undang.co/dimas-putri",
    template: "Javanese Heritage Gold",
    completion: 45,
    status: "incomplete",
    statusLabel: "Data Incomplete",
    registeredAt: "10 Mei 2026",
  },
  {
    id: "sub-004",
    couple: "Raka & Maya",
    email: "raka.maya@gmail.com",
    eventDate: "18 Des 2026",
    customUrl: "e-undang.co/raka-maya",
    template: "Tropical Paradise Bloom",
    completion: 100,
    status: "published",
    statusLabel: "Published",
    registeredAt: "1 Mei 2026",
  },
  {
    id: "sub-005",
    couple: "Fajar & Dinda",
    email: "fajardinda@gmail.com",
    eventDate: "2 Sep 2026",
    customUrl: "e-undang.co/fajar-dinda",
    template: "Midnight Luxe Noir",
    completion: 78,
    status: "draft",
    statusLabel: "Awaiting Approval",
    registeredAt: "12 Mei 2026",
  },
  {
    id: "sub-006",
    couple: "Hendra & Lina",
    email: "hendra.lina@icloud.com",
    eventDate: "29 Nov 2026",
    customUrl: "e-undang.co/hendra-lina",
    template: "Pastel Dream Garden",
    completion: 33,
    status: "incomplete",
    statusLabel: "Data Incomplete",
    registeredAt: "14 Mei 2026",
  },
];

function StatusBadge({ status, label }: { status: RowStatus; label: string }) {
  const styles: Record<RowStatus, string> = {
    published: "bg-[#ecfdf5] text-[#047857]",
    review: "bg-[#fffbeb] text-[#b45309]",
    draft: "bg-[#f3f4f6] text-[#4b5563]",
    incomplete: "bg-[#fef2f2] text-[#b91c1c]",
  };

  const dots: Record<RowStatus, string> = {
    published: "bg-[#10b981]",
    review: "bg-[#f59e0b]",
    draft: "bg-[#9ca3af]",
    incomplete: "bg-[#ef4444]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${styles[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status]}`} />
      {label}
    </span>
  );
}

function CompletionBar({ value }: { value: number }) {
  const color =
    value >= 80 ? "bg-[#10b981]" : value >= 50 ? "bg-[#f59e0b]" : "bg-[#ef4444]";

  return (
    <div className="min-w-[140px]">
      <div className="flex items-center justify-between gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e8eaed]">
          <div
            className={`h-full rounded-full transition-all ${color}`}
            style={{ width: `${value}%` }}
          />
        </div>
        <span className="shrink-0 text-[11px] font-medium tabular-nums text-[#6b7280]">
          {value}%
        </span>
      </div>
      <p className="mt-1 text-[11px] text-[#9ca3af]">Data Filled</p>
    </div>
  );
}

export default function SubmissionsTable() {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="flex items-center justify-between border-b border-[#f0f1f3] px-6 py-4">
        <div>
          <h2 className="text-[14px] font-semibold text-[#1a1d21]">
            Semua Submission
          </h2>
          <p className="mt-0.5 text-[12px] text-[#9ca3af]">
            {submissions.length} entri · diurutkan terbaru
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9ca3af]" />
            <input
              type="search"
              placeholder="Cari pasangan atau URL..."
              className="h-9 w-64 rounded-lg border-0 bg-[#f4f5f6] pl-9 pr-3 text-[13px] text-[#374151] placeholder:text-[#9ca3af] outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#d1d5db]"
            />
          </div>
          <select className="h-9 cursor-pointer rounded-lg border-0 bg-[#f4f5f6] px-3 text-[13px] text-[#374151] outline-none focus:ring-1 focus:ring-[#d1d5db]">
            <option>Semua Status</option>
            <option>Published</option>
            <option>Review Needed</option>
            <option>Data Incomplete</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#f0f1f3] bg-[#fafbfc]">
              {[
                "User / Client",
                "Event Date",
                "Custom URL",
                "Template Chosen",
                "Data Completion Status",
                "Actions",
              ].map((col) => (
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
            {submissions.map((row) => (
              <tr
                key={row.id}
                className="group transition-colors hover:bg-[#fafbfc]"
              >
                <td className="px-6 py-4">
                  <p className="text-[13px] font-semibold text-[#1a1d21]">{row.couple}</p>
                  <p className="mt-0.5 text-[12px] text-[#9ca3af]">{row.email}</p>
                  <p className="mt-0.5 text-[11px] text-[#d1d5db]">Daftar {row.registeredAt}</p>
                </td>
                <td className="px-6 py-4 text-[13px] tabular-nums text-[#374151]">
                  {row.eventDate}
                </td>
                <td className="px-6 py-4">
                  <a
                    href={`https://${row.customUrl}`}
                    className="inline-flex items-center gap-1 text-[13px] text-[#374151] transition hover:text-[#10b981]"
                  >
                    {row.customUrl}
                    <IconExternal className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </a>
                </td>
                <td className="px-6 py-4 text-[13px] text-[#374151]">{row.template}</td>
                <td className="px-6 py-4">
                  <CompletionBar value={row.completion} />
                  <div className="mt-2">
                    <StatusBadge status={row.status} label={row.statusLabel} />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      className="text-left text-[12px] font-medium text-[#6b7280] transition hover:text-[#1a1d21]"
                    >
                      View Data Form
                    </button>
                    <button
                      type="button"
                      className="text-left text-[12px] font-medium text-[#6b7280] transition hover:text-[#1a1d21]"
                    >
                      Edit Content
                    </button>
                    {row.status !== "published" && (
                      <button
                        type="button"
                        className="text-left text-[12px] font-medium text-[#10b981] transition hover:text-[#059669]"
                      >
                        Approve & Live
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-[#f0f1f3] px-6 py-3">
        <p className="text-[12px] text-[#9ca3af]">Menampilkan 1–6 dari 247</p>
        <div className="flex gap-1">
          <button
            type="button"
            className="rounded-md px-3 py-1.5 text-[12px] font-medium text-[#9ca3af]"
            disabled
          >
            Sebelumnya
          </button>
          <button
            type="button"
            className="rounded-md bg-[#1a1d21] px-3 py-1.5 text-[12px] font-medium text-white"
          >
            1
          </button>
          <button
            type="button"
            className="rounded-md px-3 py-1.5 text-[12px] font-medium text-[#374151] hover:bg-[#f4f5f6]"
          >
            2
          </button>
          <button
            type="button"
            className="rounded-md px-3 py-1.5 text-[12px] font-medium text-[#374151] hover:bg-[#f4f5f6]"
          >
            Selanjutnya
          </button>
        </div>
      </div>
    </div>
  );
}
