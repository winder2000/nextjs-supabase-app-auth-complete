import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getMockEventById,
  getMockParticipantsByEventId,
} from "@/lib/mock/events";
import { SettlementNewForm } from "./settlement-new-form";

async function SettlementNewContent({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  const { groupId, eventId } = await params;
  const event = getMockEventById(eventId);

  if (!event || event.group_id !== groupId || event.status !== "completed") {
    notFound();
  }

  const attendedCount = getMockParticipantsByEventId(eventId).filter(
    (participant) => participant.attendance === "attended"
  ).length;

  return (
    <SettlementNewForm
      groupId={groupId}
      eventId={eventId}
      attendedCount={attendedCount}
    />
  );
}

export default function SettlementNewPage({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">정산 등록</h1>
      <Suspense>
        <SettlementNewContent params={params} />
      </Suspense>
    </div>
  );
}
