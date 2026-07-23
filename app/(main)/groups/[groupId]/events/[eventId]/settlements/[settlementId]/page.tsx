import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getMockGroupById } from "@/lib/mock/groups";
import {
  getMockProfileById,
  MOCK_CURRENT_PROFILE_ID,
} from "@/lib/mock/profiles";
import {
  getMockSettlementById,
  getMockSharesBySettlementId,
} from "@/lib/mock/settlements";
import { SettlementStatusView } from "./settlement-status-view";

async function SettlementDetailContent({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string; settlementId: string }>;
}) {
  const { groupId, settlementId } = await params;
  const settlement = getMockSettlementById(settlementId);
  const group = getMockGroupById(groupId);

  if (!settlement || !group) {
    notFound();
  }

  const isOwner = group.owner_id === MOCK_CURRENT_PROFILE_ID;

  const shareRows = getMockSharesBySettlementId(settlementId).map((share) => ({
    share,
    profile: getMockProfileById(share.profile_id),
  }));

  return (
    <SettlementStatusView
      title={settlement.title}
      accountInfo={settlement.account_info}
      shareRows={shareRows}
      myProfileId={MOCK_CURRENT_PROFILE_ID}
      isOwner={isOwner}
    />
  );
}

export default function SettlementDetailPage({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string; settlementId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">정산 현황</h1>
      <Suspense>
        <SettlementDetailContent params={params} />
      </Suspense>
    </div>
  );
}
