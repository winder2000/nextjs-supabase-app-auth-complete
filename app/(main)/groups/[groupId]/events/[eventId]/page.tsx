import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalendarIcon, MapPinIcon } from "lucide-react";
import {
  getMockEventById,
  getMockParticipantsByEventId,
} from "@/lib/mock/events";
import { getMockGroupById } from "@/lib/mock/groups";
import {
  getMockProfileById,
  MOCK_CURRENT_PROFILE_ID,
} from "@/lib/mock/profiles";
import { EventAttendanceManager } from "./event-attendance-manager";

function formatEventDateTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  const { groupId, eventId } = await params;
  const event = getMockEventById(eventId);
  const group = getMockGroupById(groupId);

  if (!event || !group || event.group_id !== groupId) {
    notFound();
  }

  const isOwner = group.owner_id === MOCK_CURRENT_PROFILE_ID;

  const participantRows = getMockParticipantsByEventId(eventId).map(
    (participant) => ({
      participant,
      profile: getMockProfileById(participant.profile_id),
    })
  );

  const myParticipant = participantRows.find(
    (row) => row.participant.profile_id === MOCK_CURRENT_PROFILE_ID
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">{event.title}</h1>
        <div className="flex flex-col gap-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <CalendarIcon className="size-4" />
            {formatEventDateTime(event.event_datetime)}
          </span>
          {event.location && (
            <span className="flex items-center gap-1">
              <MapPinIcon className="size-4" />
              {event.location}
            </span>
          )}
        </div>
      </div>

      <EventAttendanceManager
        participantRows={participantRows}
        myParticipant={myParticipant}
        isOwner={isOwner}
      />

      <Link
        href={`/groups/${groupId}/events/${eventId}/settlements/new`}
        className="text-sm underline"
      >
        정산 등록으로 이동
      </Link>
    </div>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ groupId: string; eventId: string }>;
}) {
  return (
    <Suspense>
      <EventDetailContent params={params} />
    </Suspense>
  );
}
