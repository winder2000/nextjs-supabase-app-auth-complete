"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";
import type { GroupMember, Profile } from "@/lib/types/domain";

interface MemberRow {
  member: GroupMember;
  profile: Profile | undefined;
}

interface MembersManagerProps {
  /** 가입 신청 대기(requested) 목록 */
  requestedRows: MemberRow[];
  /** 확정 멤버(approved, owner 포함) 목록 */
  approvedRows: MemberRow[];
  /** 현재 로그인 사용자가 이 모임의 방장인지 여부 */
  isOwner: boolean;
}

/**
 * 가입 승인 관리 화면 (F004/F013/F014/F015)
 * - 승인/거절/강퇴/방장 위임은 클라이언트 상태(useState)로만 전환한다(Phase 2 범위)
 * - 실제 Server Action 연동 및 알림 발송은 Phase 3 Task 011에서 구현
 */
export function MembersManager({
  requestedRows: initialRequested,
  approvedRows: initialApproved,
  isOwner,
}: MembersManagerProps) {
  const [requestedRows, setRequestedRows] = useState(initialRequested);
  const [approvedRows, setApprovedRows] = useState(initialApproved);
  const [ownerMemberId, setOwnerMemberId] = useState(
    initialApproved.find((row) => row.member.role === "owner")?.member.id
  );

  const handleApprove = (row: MemberRow) => {
    // TODO(Phase 3 Task 011): 실제 승인 Server Action + notifications(join_approved) 생성
    setRequestedRows((prev) =>
      prev.filter((r) => r.member.id !== row.member.id)
    );
    setApprovedRows((prev) => [
      ...prev,
      { member: { ...row.member, status: "approved" }, profile: row.profile },
    ]);
    toast.success(`${row.profile?.name ?? "신청자"}님의 가입을 승인했습니다.`);
  };

  const handleReject = (row: MemberRow) => {
    // TODO(Phase 3 Task 011): 실제 거절 Server Action + notifications 생성
    setRequestedRows((prev) =>
      prev.filter((r) => r.member.id !== row.member.id)
    );
    toast.success(`${row.profile?.name ?? "신청자"}님의 가입을 거절했습니다.`);
  };

  const handleKick = (row: MemberRow) => {
    // TODO(Phase 3 Task 011): 실제 강퇴 Server Action(group_members 삭제/상태 전환)
    setApprovedRows((prev) =>
      prev.filter((r) => r.member.id !== row.member.id)
    );
    toast.success(`${row.profile?.name ?? "멤버"}님을 강퇴했습니다.`);
  };

  const handleDelegate = (row: MemberRow) => {
    // TODO(Phase 3 Task 011): 실제 위임 Server Action(groups.owner_id 갱신 + role 상호 전환) + owner_delegated 알림
    setApprovedRows((prev) =>
      prev.map((r) => {
        if (r.member.id === row.member.id) {
          return { ...r, member: { ...r.member, role: "owner" } };
        }
        if (r.member.id === ownerMemberId) {
          return { ...r, member: { ...r.member, role: "member" } };
        }
        return r;
      })
    );
    setOwnerMemberId(row.member.id);
    toast.success(
      `${row.profile?.name ?? "멤버"}님에게 방장 권한을 위임했습니다.`
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 가입 신청 대기 목록 (방장 전용) */}
      {isOwner && (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold">
            가입 신청 대기 ({requestedRows.length})
          </h2>
          {requestedRows.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              대기 중인 가입 신청이 없습니다.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {requestedRows.map((row) => (
                <Card key={row.member.id}>
                  <CardContent className="flex items-center justify-between gap-2 p-3">
                    <div className="flex items-center gap-2">
                      <Avatar>
                        <AvatarFallback>
                          {row.profile?.name?.slice(0, 1) ?? "?"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">
                        {row.profile?.name ?? "알 수 없음"}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
                        onClick={() => handleApprove(row)}
                      >
                        승인
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
                          >
                            거절
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              가입 신청을 거절할까요?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              {row.profile?.name ?? "신청자"}님의 가입 신청을
                              거절합니다. 이 작업은 되돌릴 수 없습니다.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>취소</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleReject(row)}
                            >
                              거절하기
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      )}

      <Separator />

      {/* 확정 멤버 명단 */}
      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold">
          확정 멤버 ({approvedRows.length})
        </h2>
        <div className="flex flex-col gap-2">
          {approvedRows.map((row) => (
            <Card key={row.member.id}>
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
                      {row.member.role === "owner" && (
                        <span className="ml-1 text-xs text-muted-foreground">
                          (방장)
                        </span>
                      )}
                    </p>
                    {row.profile?.phone && (
                      <p className="text-xs text-muted-foreground">
                        {row.profile.phone}
                      </p>
                    )}
                  </div>
                </div>
                {isOwner && row.member.role !== "owner" && (
                  <div className="flex gap-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
                        >
                          위임
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            방장 권한을 위임할까요?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            {row.profile?.name ?? "멤버"}님에게 방장 권한을
                            위임하면 본인은 일반 멤버가 됩니다.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>취소</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelegate(row)}
                          >
                            위임하기
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="destructive"
                          className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
                        >
                          강퇴
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            멤버를 강퇴할까요?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            {row.profile?.name ?? "멤버"}님을 모임에서
                            강퇴합니다. 이 작업은 되돌릴 수 없습니다.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>취소</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleKick(row)}>
                            강퇴하기
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
