import { Suspense } from "react";
import { getMockNotificationsByRecipientId } from "@/lib/mock/notifications";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";
import { NotificationsList } from "./notifications-list";

async function NotificationsContent() {
  const notifications = getMockNotificationsByRecipientId(
    MOCK_CURRENT_PROFILE_ID
  ).sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return <NotificationsList initialNotifications={notifications} />;
}

export default function NotificationsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">알림함</h1>
      <Suspense>
        <NotificationsContent />
      </Suspense>
    </div>
  );
}
