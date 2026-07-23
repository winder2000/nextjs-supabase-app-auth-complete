import Link from "next/link";
import { CalendarCheck, Megaphone, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";

const FEATURE_ITEMS = [
  {
    icon: CalendarCheck,
    title: "회차별 참석·출석 관리",
    description: "최초 가입 후엔 회차마다 참석 의사표시와 출석 체크만 반복",
  },
  {
    icon: Megaphone,
    title: "공지 필독 확인",
    description: "공지 등록과 읽음 추적으로 결석자도 놓치지 않게 전달",
  },
  {
    icon: Wallet,
    title: "자동 균등 정산",
    description: "출석 확정 인원 기준 회비를 자동 계산하고 입금 현황 추적",
  },
] as const;

/**
 * 비로그인 사용자를 위한 랜딩 화면 (F011 진입점)
 * - 실제 인증 여부는 (main)/page.tsx에서 서버 컴포넌트로 분기해 이 컴포넌트를 렌더링한다
 */
export function LandingPage() {
  return (
    <div className="flex flex-col items-center gap-10 py-10 text-center">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-extrabold tracking-tight">모임</h1>
        <p className="text-sm text-muted-foreground">
          스터디·골프·친목 모임의 일정, 공지, 회비 정산을
          <br />
          카카오톡 대화방 대신 하나의 앱에서 처리하세요.
        </p>
      </div>

      <div className="flex w-full flex-col gap-3">
        {FEATURE_ITEMS.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <CardContent className="flex flex-col items-center gap-2 p-5">
              <Icon className="size-6" />
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button
        asChild
        size="lg"
        className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
      >
        <Link href="/auth/login">로그인하고 시작하기</Link>
      </Button>

      <p className="text-xs text-muted-foreground">
        5~10명 규모 소모임 운영에 최적화된 서비스입니다.
      </p>
    </div>
  );
}
