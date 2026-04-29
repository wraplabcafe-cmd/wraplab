import Link from "next/link";
import { DashboardHeader } from "@/components/dashboard-header";
import { SidebarNav } from "@/components/sidebar-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-card flex flex-col">
        <div className="p-6 border-b">
          <Link href="/dashboard" className="font-semibold text-lg text-primary">
            The Wrap Lab
          </Link>
          <p className="text-xs text-muted-foreground mt-0.5">Admin</p>
        </div>
        <SidebarNav />
      </aside>
      <main className="flex-1 overflow-auto">
        <DashboardHeader />
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
