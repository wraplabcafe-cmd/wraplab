"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const titles: Record<string, string> = {
  "/dashboard": "Analytics",
  "/dashboard/menu": "Menu Management",
  "/dashboard/subscription-plans": "Subscription Plans",
  "/dashboard/customers": "Customers",
  "/dashboard/orders": "Orders",
  "/dashboard/delivery": "Delivery Scheduling",
  "/dashboard/offers": "Offers",
};

export function DashboardHeader() {
  const pathname = usePathname();
  const title = titles[pathname] ?? "Dashboard";
  return (
    <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{title}</h1>
        <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
          The Wrap Lab Admin
        </Link>
      </div>
    </header>
  );
}
