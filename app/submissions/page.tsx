import AdminHeader from "../components/AdminHeader";
import StatCards from "../components/StatCards";
import SubmissionsTable from "../components/SubmissionsTable";

export default function SubmissionsPage() {
  return (
    <>
      <AdminHeader
        title="User Submissions & Data Management"
        subtitle="Kelola input data undangan dari klien"
      />
      <main className="flex-1 overflow-y-auto p-8">
        <StatCards />
        <div className="mt-8">
          <SubmissionsTable />
        </div>
      </main>
    </>
  );
}
