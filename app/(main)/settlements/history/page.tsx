import Link from "next/link";

export default function SettlementHistoryPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">정산 이력</h1>
      <p className="text-muted-foreground">
        모임별 과거 정산 목록과 총액·인당 금액·완료율을 확인합니다.
      </p>
      <Link href="/settlements/history/1" className="underline">
        상세 보기 (예시)
      </Link>
    </div>
  );
}
