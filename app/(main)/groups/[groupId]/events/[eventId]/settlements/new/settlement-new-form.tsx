"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusIcon, TrashIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";

interface CostItem {
  id: string;
  name: string;
  amount: string;
}

interface SettlementNewFormProps {
  groupId: string;
  eventId: string;
  /** 출석 확정(attended) 인원 수 — 균등 분담 미리보기 계산 기준 */
  attendedCount: number;
}

/**
 * 정산 등록 화면 (F008)
 * - 비용 항목은 배열 상태(useState)로 다중 입력/삭제한다
 * - 균등 분담 미리보기는 표시용 계산일 뿐이며, 검증된 비즈니스 로직이 아니다.
 *   실제 균등 분담 계산/저장은 Phase 5 Task 019에서 재구현한다.
 */
export function SettlementNewForm({
  groupId,
  eventId,
  attendedCount,
}: SettlementNewFormProps) {
  const router = useRouter();
  const [items, setItems] = useState<CostItem[]>([
    { id: crypto.randomUUID(), name: "", amount: "" },
  ]);
  const [accountInfo, setAccountInfo] = useState("");

  const totalAmount = items.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0
  );
  const perPersonAmount =
    attendedCount > 0 ? Math.ceil(totalAmount / attendedCount) : 0;

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: "", amount: "" },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) =>
      prev.length > 1 ? prev.filter((item) => item.id !== id) : prev
    );
  };

  const handleItemChange = (
    id: string,
    field: "name" | "amount",
    value: string
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = () => {
    // TODO(Phase 5 Task 019): 실제 정산 등록 Server Action + settlement_shares 생성 + settlement_request 알림
    console.log("[정산 등록 시뮬레이션]", { items, accountInfo, totalAmount });
    toast.success("정산 요청을 발송했습니다.");
    router.push(
      `/groups/${groupId}/events/${eventId}/settlements/settlement-01`
    );
  };

  const isValid =
    items.every((item) => item.name.trim() && Number(item.amount) > 0) &&
    accountInfo.trim().length > 0;

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">비용 항목</h2>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
            onClick={handleAddItem}
          >
            <PlusIcon className="size-4" />
            항목 추가
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex items-center gap-2 p-3">
                <Input
                  placeholder="항목명 (예: 그린피)"
                  value={item.name}
                  onChange={(e) =>
                    handleItemChange(item.id, "name", e.target.value)
                  }
                />
                <Input
                  type="number"
                  inputMode="numeric"
                  placeholder="금액"
                  className="w-28"
                  value={item.amount}
                  onChange={(e) =>
                    handleItemChange(item.id, "amount", e.target.value)
                  }
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
                  onClick={() => handleRemoveItem(item.id)}
                  disabled={items.length === 1}
                >
                  <TrashIcon className="size-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section className="flex flex-col gap-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">총액</span>
          <span className="font-semibold">
            {totalAmount.toLocaleString()}원
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            출석 확정 인원 ({attendedCount}명) 기준 인당 금액
          </span>
          <span className="font-semibold">
            {perPersonAmount.toLocaleString()}원
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          * 위 인당 금액은 표시용 미리보기이며, 실제 균등 분담 계산·저장 로직은
          이후 별도로 구현됩니다.
        </p>
      </section>

      <Separator />

      <section className="flex flex-col gap-2">
        <Label htmlFor="account-info">계좌정보</Label>
        <Input
          id="account-info"
          placeholder="예: 국민은행 123456-78-901234 (홍길동)"
          value={accountInfo}
          onChange={(e) => setAccountInfo(e.target.value)}
        />
      </section>

      <Button
        type="button"
        className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
        disabled={!isValid}
        onClick={handleSubmit}
      >
        정산 요청 발송
      </Button>
    </div>
  );
}
