import { LayoutDashboard, Calendar, Users, BarChart3 } from "lucide-react";
import Link from "next/link";
import { AdminLogoutButton } from "./admin-logout-button";

const SIDEBAR_ITEMS = [
  { href: "/admin/dashboard", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/events", label: "이벤트 관리", icon: Calendar },
  { href: "/admin/users", label: "사용자 관리", icon: Users },
  { href: "/admin/stats", label: "통계 분석", icon: BarChart3 },
] as const;

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 shrink-0 flex-col justify-between bg-neutral-950 text-neutral-100">
        <div>
          <div className="px-4 py-5 text-lg font-semibold">관리자</div>
          <nav className="flex flex-col gap-1 px-2">
            {SIDEBAR_ITEMS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-neutral-100"
              >
                <Icon size={18} strokeWidth={2} />
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="px-2 py-4">
          <AdminLogoutButton />
        </div>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
