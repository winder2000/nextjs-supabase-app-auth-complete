"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  SETTLEMENT_SHARE_STATUS_COLORS,
  TOUCH_TARGET_MIN_HEIGHT_CLASS,
} from "@/lib/mock/design-tokens";
import type { SettlementShare, Profile } from "@/lib/types/domain";

const SETTLEMENT_SHARE_STATUS_LABELS: Record<
  SettlementShare["status"],
  string
> = {
  requested: "입금 대기",
  paid_reported: "입금 확인 중",
  confirmed: "확인 완료",
};

interface ShareRow {
  share: SettlementShare;
  profile: Profile | undefined;
}

interface SettlementStatusViewProps {
  title: string;
  accountInfo: string;
  shareRows: ShareRow[];
  myProfileId: string;
  isOwner: boolean;
}

/**
 * 정산 현황 화면 (F009)
 * - 입금 완료(참여자 자기 신고)/입금 확인(방장)은 클라이언트 상태(useState)로만 전환한다
 * - 실제 Server Action 연동은 Phase 5 Task 019에서 구현
 */
export function SettlementStatusView({
  title,
  accountInfo,
  shareRows: initialRows,
  myProfileId,
  isOwner,
}: SettlementStatusViewProps) {
  const [rows, setRows] = useState(initialRows);

  const myRow = rows.find((row) => row.share.profile_id === myProfileId);

  const handleReportPaid = () => {
    // TODO(Phase 5 Task 019): 실제 status=paid_reported 갱신 Server Action
    setRows((prev) =>
      prev.map((row) =>
        row.share.profile_id === myProfileId
          ? { ...row, share: { ...row.share, status: "paid_reported" } }
          : row
      )
    );
    toast.success("입금 완료를 신고했습니다.");
  };

  const handleConfirmPaid = (row: ShareRow) => {
    // TODO(Phase 5 Task 019): 실제 status=confirmed 갱신 Server Action
    setRows((prev) =>
      prev.map((r) =>
        r.share.id === row.share.id
          ? { ...r, share: { ...r.share, status: "confirmed" } }
          : r
      )
    );
    toast.success(`${row.profile?.name ?? "참여자"}님의 입금을 확인했습니다.`);
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="flex flex-col gap-3 p-4">
          <h2 className="font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground">{accountInfo}</p>
          {myRow && (
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">내 분담액</p>
                <p className="text-lg font-bold">
                  {myRow.share.share_amount.toLocaleString()}원
                </p>
              </div>
              <Badge
                variant="outline"
                className={SETTLEMENT_SHARE_STATUS_COLORS[myRow.share.status]}
              >
                {SETTLEMENT_SHARE_STATUS_LABELS[myRow.share.status]}
              </Badge>
            </div>
          )}
          {myRow && myRow.share.status === "requested" && (
            <Button
              className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
              onClick={handleReportPaid}
            >
              입금 완료
            </Button>
          )}
        </CardContent>
      </Card>

      {isOwner && (
        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">참여자별 정산 현황</h3>
          <div className="flex flex-col gap-2">
            {rows.map((row) => (
              <Card key={row.share.id}>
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
                        {row.share.share_amount.toLocaleString()}원
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={
                        SETTLEMENT_SHARE_STATUS_COLORS[row.share.status]
                      }
                    >
                      {SETTLEMENT_SHARE_STATUS_LABELS[row.share.status]}
                    </Badge>
                    {row.share.status === "paid_reported" && (
                      <Button
                        size="sm"
                        className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
                        onClick={() => handleConfirmPaid(row)}
                      >
                        입금 확인
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
