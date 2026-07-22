import Link from "next/link";
import { Suspense } from "react";

async function GroupTabs({ params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;

  const tabs = [
    { href: `/groups/${groupId}`, label: "일정정보" },
    { href: `/groups/${groupId}/members`, label: "가입승인관리" },
    { href: `/groups/${groupId}/announcements`, label: "공지" },
  ] as const;

  return (
    <div className="flex gap-1 border-b">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}

export default function GroupLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ groupId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <Suspense>
        <GroupTabs params={params} />
      </Suspense>
      {children}
    </div>
  );
}
