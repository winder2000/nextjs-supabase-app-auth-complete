"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";
import type { EventParticipant, Profile } from "@/lib/types/domain";
import type { AttendanceStatus, RsvpStatus } from "@/lib/types/enums";

interface ParticipantRow {
  participant: EventParticipant;
  profile: Profile | undefined;
}

interface EventAttendanceManagerProps {
  participantRows: ParticipantRow[];
  /** 현재 로그인 사용자의 참석 정보(없으면 아직 미응답) */
  myParticipant: ParticipantRow | undefined;
  /** 현재 로그인 사용자가 이 모임의 방장인지 여부(출석 체크 권한) */
  isOwner: boolean;
}

const RSVP_LABELS: Record<RsvpStatus, string> = {
  attending: "참석 예정",
  not_attending: "불참",
};

const ATTENDANCE_LABELS: Record<AttendanceStatus, string> = {
  attended: "출석",
  no_show: "노쇼",
};

/**
 * 회차 상세 / 출석 관리 화면 (F005)
 * - RSVP 토글과 출석 체크는 클라이언트 상태(useState)로만 전환한다(Phase 2 범위)
 * - 실제 Server Action 연동은 Phase 3 Task 012에서 구현
 */
export function EventAttendanceManager({
  participantRows: initialRows,
  myParticipant,
  isOwner,
}: EventAttendanceManagerProps) {
  const [rows, setRows] = useState(initialRows);
  const [myRsvp, setMyRsvp] = useState<RsvpStatus | null>(
    myParticipant?.participant.rsvp ?? null
  );

  const noShowCount = rows.filter(
    (row) => row.participant.attendance === "no_show"
  ).length;

  const handleRsvpToggle = (next: RsvpStatus) => {
    // TODO(Phase 3 Task 012): 실제 event_participants.rsvp 갱신 Server Action
    setMyRsvp(next);
    toast.success(
      next === "attending"
        ? "참석 의사를 표시했습니다."
        : "불참으로 표시했습니다."
    );
  };

  const handleAttendanceToggle = (row: ParticipantRow) => {
    // TODO(Phase 3 Task 012): 실제 attendance 갱신 Server Action + 노쇼 이력 누적
    const next: AttendanceStatus =
      row.participant.attendance === "attended" ? "no_show" : "attended";
    setRows((prev) =>
      prev.map((r) =>
        r.participant.id === row.participant.id
          ? { ...r, participant: { ...r.participant, attendance: next } }
          : r
      )
    );
    toast.success(
      `${row.profile?.name ?? "참여자"}님을 ${ATTENDANCE_LABELS[next]}(으)로 체크했습니다.`
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 참석 의사표시 (멤버) */}
      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold">내 참석 의사표시</h2>
        <div className="flex gap-2">
          <Button
            variant={myRsvp === "attending" ? "default" : "outline"}
            className={`flex-1 ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
            onClick={() => handleRsvpToggle("attending")}
          >
            참석 예정
          </Button>
          <Button
            variant={myRsvp === "not_attending" ? "default" : "outline"}
            className={`flex-1 ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
            onClick={() => handleRsvpToggle("not_attending")}
          >
            불참
          </Button>
        </div>
      </section>

      {/* 참석 의사표시 인원 목록 + (방장) 출석 체크 */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">참여자 ({rows.length})</h2>
          {noShowCount > 0 && (
            <Badge variant="outline" className="text-xs">
              노쇼 {noShowCount}명
            </Badge>
          )}
        </div>
        <div className="flex flex-col gap-2">
          {rows.map((row) => (
            <Card key={row.participant.id}>
              <CardContent className="flex items-center justify-between gap-2 p-3">
                <div className="flex items-center gap-2">
                  <Avatar>
                    <AvatarFallback>
                      {row.profile?.name?.slice(0, 1) ?? "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">
                      {row.profile?.name ?? "알 수 없음"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {row.participant.rsvp
                        ? RSVP_LABELS[row.participant.rsvp]
                        : "미응답"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {row.participant.attendance && (
                    <Badge
                      variant="outline"
                      className={
                        row.participant.attendance === "attended"
                          ? "border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
                          : "border-red-200 bg-red-100 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
                      }
                    >
                      {ATTENDANCE_LABELS[row.participant.attendance]}
                    </Badge>
                  )}
                  {isOwner && (
                    <Button
                      size="sm"
                      variant="outline"
                      className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
                      onClick={() => handleAttendanceToggle(row)}
                    >
                      {row.participant.attendance === "attended"
                        ? "노쇼로 변경"
                        : "출석 체크"}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
