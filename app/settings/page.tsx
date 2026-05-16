import AdminHeader from "../components/AdminHeader";

export default function SettingsPage() {
  return (
    <>
      <AdminHeader title="Settings" />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-lg rounded-xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h2 className="text-[14px] font-semibold text-[#1a1d21]">Preferensi Admin</h2>
          <div className="mt-4 space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-[13px] text-[#374151]">Notifikasi submission baru</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded accent-[#10b981]" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-[13px] text-[#374151]">Email digest harian</span>
              <input type="checkbox" className="h-4 w-4 rounded accent-[#10b981]" />
            </label>
          </div>
        </div>
      </main>
    </>
  );
}
