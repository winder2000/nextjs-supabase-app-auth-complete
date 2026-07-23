"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BellIcon,
  CheckCircleIcon,
  MegaphoneIcon,
  WalletIcon,
  UserCogIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { NOTIFICATION_TYPE_LABELS } from "@/lib/mock/design-tokens";
import type { Notification } from "@/lib/types/domain";
import type { NotificationType } from "@/lib/types/enums";

const NOTIFICATION_TYPE_ICONS: Record<NotificationType, typeof BellIcon> = {
  join_approved: CheckCircleIcon,
  announcement: MegaphoneIcon,
  settlement_request: WalletIcon,
  owner_delegated: UserCogIcon,
};

/** 알림 유형별 관련 리소스로 이동할 링크 (Phase 2 더미 단계에서는 관련 리소스의 상위 화면으로 연결) */
function getNotificationLink(notification: Notification): string {
  switch (notification.type) {
    case "join_approved":
    case "owner_delegated":
      return `/groups/${notification.related_id}`;
    case "announcement":
      return "/";
    case "settlement_request":
      return "/settlements/history";
    default:
      return "/";
  }
}

function formatDateTime(isoString: string): string {
  return new Date(isoString).toLocaleString("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface NotificationsListProps {
  initialNotifications: Notification[];
}

/**
 * 알림함 화면 (F010)
 * - 클릭 시 관련 리소스로 이동하며, 읽음 처리는 클라이언트 상태로만 반영한다(Phase 2 범위)
 * - 실제 Server Action 연동(is_read 갱신)은 Phase 3 Task 014에서 구현
 */
export function NotificationsList({
  initialNotifications,
}: NotificationsListProps) {
  const [notifications, setNotifications] = useState(initialNotifications);

  const handleClick = (id: string) => {
    // TODO(Phase 3 Task 014): 실제 is_read 갱신 Server Action
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
  };

  if (notifications.length === 0) {
    return <p className="text-sm text-muted-foreground">알림이 없습니다.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {notifications.map((notification) => {
        const Icon = NOTIFICATION_TYPE_ICONS[notification.type];
        return (
          <Link
            key={notification.id}
            href={getNotificationLink(notification)}
            onClick={() => handleClick(notification.id)}
          >
            <Card
              className={`transition-colors hover:bg-accent/50 ${
                notification.is_read ? "opacity-60" : ""
              }`}
            >
              <CardContent className="flex items-center gap-3 p-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {NOTIFICATION_TYPE_LABELS[notification.type]}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(notification.created_at)}
                  </p>
                </div>
                {!notification.is_read && (
                  <span className="size-2 shrink-0 rounded-full bg-destructive" />
                )}
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
