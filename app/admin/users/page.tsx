import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockAdminUsers } from "@/lib/mock/admin";

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * 관리자 사용자 관리 화면 (F016)
 * - 전체 사용자를 조회하고 정지/강제 삭제하는 화면. 실제 Server Action 연동은 Task 016-1에서 진행.
 */
export default function AdminUsersPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">사용자 관리</h1>
        <p className="text-muted-foreground">
          전체 사용자를 조회하고 필요 시 정지·강제 삭제합니다.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        {mockAdminUsers.map((user) => (
          <Card key={user.id}>
            <CardContent className="flex items-center justify-between gap-2 p-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{user.name.slice(0, 1)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{user.name}</p>
                    {user.isAdmin && (
                      <Badge variant="outline" className="text-xs">
                        관리자
                      </Badge>
                    )}
                    {user.isSuspended && (
                      <Badge
                        variant="outline"
                        className="border-red-200 bg-red-100 text-xs text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
                      >
                        정지됨
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                  <p className="text-xs text-muted-foreground">
                    가입일 {formatDate(user.joinedAt)} · 가입 모임{" "}
                    {user.groupCount}개
                  </p>
                </div>
              </div>
              {!user.isAdmin && (
                <div className="flex shrink-0 gap-2">
                  <Button size="sm" variant="outline">
                    {user.isSuspended ? "정지 해제" : "정지"}
                  </Button>
                  <Button size="sm" variant="destructive">
                    강제 삭제
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
