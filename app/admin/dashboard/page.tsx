import Link from "next/link";
import { Activity, Calendar, TrendingUp, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  mockAdminRecentEvents,
  mockAdminStats,
  mockAdminUsers,
} from "@/lib/mock/admin";

const STAT_ICONS = [Calendar, Users, Activity, TrendingUp] as const;

function formatEventDateTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminDashboardPage() {
  const recentUsers = [...mockAdminUsers]
    .sort(
      (a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
    )
    .slice(0, 3);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">대시보드</h1>
        <p className="text-muted-foreground">
          관리자 주요 지표와 최근 활동을 확인하세요
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {mockAdminStats.map((stat, index) => {
          const Icon = STAT_ICONS[index];
          return (
            <Card key={stat.label}>
              <CardContent className="flex flex-col gap-2 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                  <Icon className="size-4 text-muted-foreground" />
                </div>
                <span className="text-2xl font-bold">{stat.value}</span>
                <span
                  className={
                    stat.changeType === "up"
                      ? "text-xs text-emerald-600 dark:text-emerald-400"
                      : "text-xs text-red-600 dark:text-red-400"
                  }
                >
                  {stat.change}
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardContent className="flex flex-col gap-3 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">최근 이벤트</h2>
              <Link
                href="/admin/events"
                className="text-sm text-muted-foreground underline"
              >
                모두 보기
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              {mockAdminRecentEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between gap-2 rounded-md border p-3"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{event.title}</span>
                      <Badge variant="outline" className="text-xs">
                        {event.status === "scheduled" ? "예정" : "완료"}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatEventDateTime(event.eventDatetime)} ·{" "}
                      {event.ownerName}
                    </span>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    참여 {event.participantCount}명
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col gap-3 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">최근 가입 사용자</h2>
              <Link
                href="/admin/users"
                className="text-sm text-muted-foreground underline"
              >
                모두 보기
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              {recentUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 rounded-md border p-3"
                >
                  <Avatar>
                    <AvatarFallback>{user.name.slice(0, 1)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
