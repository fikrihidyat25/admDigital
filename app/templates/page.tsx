import AdminHeader from "../components/AdminHeader";

const templates = [
  { name: "Rustic Vineyard", usage: 68, status: "Active" },
  { name: "Urban Chic", usage: 45, status: "Active" },
  { name: "Javanese Heritage Gold", usage: 32, status: "Active" },
  { name: "Midnight Luxe Noir", usage: 18, status: "Draft" },
];

export default function TemplatesPage() {
  return (
    <>
      <AdminHeader title="Template Management" />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="grid grid-cols-2 gap-4">
          {templates.map((t) => (
            <div
              key={t.name}
              className="flex items-center justify-between rounded-xl bg-white px-6 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <div>
                <p className="text-[14px] font-semibold text-[#1a1d21]">{t.name}</p>
                <p className="mt-1 text-[12px] text-[#9ca3af]">{t.usage} kali dipilih</p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  t.status === "Active"
                    ? "bg-[#ecfdf5] text-[#047857]"
                    : "bg-[#f3f4f6] text-[#6b7280]"
                }`}
              >
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
