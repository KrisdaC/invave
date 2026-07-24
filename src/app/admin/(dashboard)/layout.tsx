import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/adminSession";
import AdminNav from "@/components/admin/AdminNav";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-black">
      <AdminNav />
      <main className="mx-auto flex max-w-4xl flex-col gap-12 px-8 py-12">
        {children}
      </main>
    </div>
  );
}
