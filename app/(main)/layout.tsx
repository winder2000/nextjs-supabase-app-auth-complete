import { AuthButton } from "@/components/auth-button";
import { EnvVarWarning } from "@/components/env-var-warning";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { hasEnvVars } from "@/lib/utils";
import { Bell, Home, Receipt, User } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

const BOTTOM_NAV_ITEMS = [
  { href: "/", label: "홈", icon: Home, hasBadge: false },
  { href: "/notifications", label: "알림함", icon: Bell, hasBadge: true },
  {
    href: "/settlements/history",
    label: "정산이력",
    icon: Receipt,
    hasBadge: false,
  },
  { href: "/me", label: "마이페이지", icon: User, hasBadge: false },
] as const;

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-sm flex-col bg-background shadow-xl">
      <header className="flex h-14 w-full shrink-0 items-center justify-between gap-2 border-b px-4 text-sm">
        <Link href="/" className="shrink-0 font-semibold">
          모임
        </Link>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <div className="min-w-0 flex-1">
            {!hasEnvVars ? (
              <EnvVarWarning />
            ) : (
              <Suspense>
                <AuthButton />
              </Suspense>
            )}
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      <main className="flex-1 p-4 pb-24">{children}</main>

      <nav className="fixed bottom-0 left-1/2 w-full max-w-sm -translate-x-1/2 border-t bg-background">
        <div className="flex items-center justify-around">
          {BOTTOM_NAV_ITEMS.map(({ href, label, icon: Icon, hasBadge }) => (
            <Link
              key={href}
              href={href}
              className="relative flex flex-1 flex-col items-center gap-1 py-3 text-xs text-muted-foreground hover:text-foreground"
            >
              <Icon size={20} strokeWidth={2} />
              {hasBadge && (
                <span className="absolute right-1/3 top-2 size-2 rounded-full bg-destructive" />
              )}
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
