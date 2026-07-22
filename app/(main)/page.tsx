import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">내 모임</h1>
      <p className="text-muted-foreground">
        가입한 모임을 다가오는 일정순으로 확인할 수 있습니다.
      </p>
      <Link href="/groups/new" className="text-primary underline">
        모임 만들기
      </Link>
      <Link href="/groups/1" className="underline">
        모임 상세 보기 (예시)
      </Link>
    </div>
  );
}
