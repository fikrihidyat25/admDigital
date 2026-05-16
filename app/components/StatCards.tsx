type Stat = {
  label: string;
  value: string;
  detail?: string;
  variant?: "default" | "warning" | "success";
};

const stats: Stat[] = [
  { label: "Total Registrations", value: "247", detail: "+12 minggu ini" },
  {
    label: "Pending Activations",
    value: "18",
    detail: "Menunggu data lengkap",
    variant: "warning",
  },
  {
    label: "Published Links",
    value: "198",
    detail: "80% dari total bayar",
    variant: "success",
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl bg-white px-6 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-start justify-between">
            <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#6b7280]">
              {stat.label}
            </p>
            {stat.variant === "warning" && (
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#f59e0b]" title="Perlu perhatian" />
            )}
            {stat.variant === "success" && (
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#10b981]" />
            )}
          </div>
          <p className="mt-2 text-[28px] font-semibold leading-none tracking-tight text-[#1a1d21]">
            {stat.value}
          </p>
          {stat.detail && <p className="mt-2 text-[12px] text-[#9ca3af]">{stat.detail}</p>}
        </div>
      ))}
    </div>
  );
}
