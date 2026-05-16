import AdminHeader from "../components/AdminHeader";

export default function PaymentsPage() {
  return (
    <>
      <AdminHeader title="Payments" subtitle="Transaksi & rekonsiliasi" />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="grid grid-cols-3 gap-5">
          {[
            { label: "Revenue Bulan Ini", value: "Rp 42,3 jt" },
            { label: "Transaksi Sukses", value: "198" },
            { label: "Refund / Pending", value: "3" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl bg-white px-6 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#6b7280]">
                {s.label}
              </p>
              <p className="mt-2 text-[24px] font-semibold text-[#1a1d21]">{s.value}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
