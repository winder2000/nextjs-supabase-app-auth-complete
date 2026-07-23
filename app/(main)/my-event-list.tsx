import Link from "next/link";
import { MapPinIcon, UsersIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { GROUP_TYPE_COLORS, GROUP_TYPE_ICONS } from "@/lib/mock/design-tokens";
import type { Event, Group } from "@/lib/types/domain";

export interface MyEventCardData {
  event: Event;
  group: Group;
  participantCount: number;
}

const EVENT_STATUS_LABELS: Record<Event["status"], string> = {
  scheduled: "예정",
  completed: "종료",
};

function formatEventDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function EventCard({ event, group, participantCount }: MyEventCardData) {
  const Icon = GROUP_TYPE_ICONS[group.type];
  const colors = GROUP_TYPE_COLORS[group.type];
  const statusLabel =
    EVENT_STATUS_LABELS[event.status as Event["status"]] ?? event.status;

  return (
    <Link href={`/groups/${group.id}/events/${event.id}`}>
      <Card className="transition-colors hover:bg-accent/50">
        <CardContent className="flex gap-3 p-4">
          <div
            className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${colors.iconBg}`}
          >
            <Icon size={22} className={colors.iconText} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="truncate font-semibold">{event.title}</h3>
              <Badge variant="outline" className="shrink-0 text-xs">
                {statusLabel}
              </Badge>
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              {formatEventDate(event.event_datetime)}
            </p>
            <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
              {event.location && (
                <span className="flex items-center gap-1">
                  <MapPinIcon className="size-3.5" />
                  {event.location}
                </span>
              )}
              <span className="flex items-center gap-1">
                <UsersIcon className="size-3.5" />
                {participantCount}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

interface MyEventListProps {
  createdEvents: MyEventCardData[];
  joinedEvents: MyEventCardData[];
}

/**
 * 로그인한 일반 사용자의 홈 화면 (F002)
 * - "내가 만든 이벤트"(내가 방장인 모임의 회차)와 "내가 참여한 이벤트"(참여자로 가입한 모임의 회차)를
 *   섹션으로 구분해 보여준다
 */
export function MyEventList({ createdEvents, joinedEvents }: MyEventListProps) {
  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold text-muted-foreground">
          내가 만든 이벤트 ({createdEvents.length})
        </h2>
        {createdEvents.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            내가 만든 모임의 예정된 이벤트가 없습니다.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {createdEvents.map((item) => (
              <EventCard key={item.event.id} {...item} />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-sm font-semibold text-muted-foreground">
          내가 참여한 이벤트 ({joinedEvents.length})
        </h2>
        {joinedEvents.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            참여 중인 모임의 예정된 이벤트가 없습니다.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {joinedEvents.map((item) => (
              <EventCard key={item.event.id} {...item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
