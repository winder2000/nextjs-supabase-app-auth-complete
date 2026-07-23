"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";
import type { MembershipStatus } from "@/lib/types/enums";

interface JoinRequestButtonProps {
  /** 현재 로그인 사용자의 가입 상태. 멤버가 아예 없으면 null */
  initialStatus: MembershipStatus | null;
}

/**
 * 가입 신청 버튼
 * - 미가입(null): "가입 신청" 버튼 활성화, 클릭 시 requested 상태로 전환(시뮬레이션)
 * - requested: "승인 대기 중" 비활성 버튼
 * - approved: 이미 멤버이므로 버튼 대신 안내 문구
 * - rejected: 재신청 가능하도록 "가입 신청" 버튼 활성화
 */
export function JoinRequestButton({ initialStatus }: JoinRequestButtonProps) {
  const [status, setStatus] = useState<MembershipStatus | null>(initialStatus);

  if (status === "approved") {
    return (
      <p className="text-sm text-muted-foreground">이미 가입된 모임입니다.</p>
    );
  }

  const handleJoinRequest = () => {
    // TODO(Phase 3 Task 009~010): 실제 가입 신청 Server Action 연동
    console.log("[가입 신청 시뮬레이션]");
    setStatus("requested");
    toast.success("가입 신청을 보냈습니다. 승인을 기다려주세요.");
  };

  if (status === "requested") {
    return (
      <Button disabled className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}>
        승인 대기 중
      </Button>
    );
  }

  return (
    <Button
      onClick={handleJoinRequest}
      className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
    >
      {status === "rejected" ? "다시 가입 신청" : "가입 신청"}
    </Button>
  );
}
