import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { mockAdminRecentEvents } from "@/lib/mock/admin";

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

/**
 * 관리자 이벤트(회차) 관리 화면 (F016)
 * - 전체 모임의 회차를 조회·정지(강제 삭제)하는 화면. 실제 Server Action 연동은 Task 016-1에서 진행.
 */
export default function AdminEventsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold">이벤트 관리</h1>
        <p className="text-muted-foreground">
          전체 모임의 회차(이벤트) 목록을 조회하고 관리합니다.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-4 font-medium">이벤트명</th>
                <th className="p-4 font-medium">주최자</th>
                <th className="p-4 font-medium">일시</th>
                <th className="p-4 font-medium">참여 인원</th>
                <th className="p-4 font-medium">상태</th>
              </tr>
            </thead>
            <tbody>
              {mockAdminRecentEvents.map((event) => (
                <tr key={event.id} className="border-b last:border-0">
                  <td className="p-4 font-medium">{event.title}</td>
                  <td className="p-4">{event.ownerName}</td>
                  <td className="p-4 text-muted-foreground">
                    {formatEventDateTime(event.eventDatetime)}
                  </td>
                  <td className="p-4">{event.participantCount}명</td>
                  <td className="p-4">
                    <Badge variant="outline">
                      {event.status === "scheduled" ? "예정" : "완료"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
