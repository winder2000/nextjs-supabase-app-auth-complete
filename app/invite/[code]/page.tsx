import { Suspense } from "react";

async function InviteContent({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  return (
    <p className="text-muted-foreground">
      초대 코드 {code}로 모임에 가입 신청합니다.
    </p>
  );
}

export default function InvitePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">초대 링크</h1>
      <Suspense>
        <InviteContent params={params} />
      </Suspense>
    </div>
  );
}
