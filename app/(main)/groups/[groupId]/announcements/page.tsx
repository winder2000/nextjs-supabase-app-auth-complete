import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getMockAnnouncementsByGroupId,
  getMockReadsByAnnouncementId,
  getMockReadByAnnouncementAndProfile,
} from "@/lib/mock/announcements";
import { getMockGroupById } from "@/lib/mock/groups";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";
import { AnnouncementsList } from "./announcements-list";

async function AnnouncementsContent({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const group = getMockGroupById(groupId);

  if (!group) {
    notFound();
  }

  const announcements = getMockAnnouncementsByGroupId(groupId).sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const rows = announcements.map((announcement) => ({
    announcement,
    readCount: getMockReadsByAnnouncementId(announcement.id).length,
    isReadByMe:
      getMockReadByAnnouncementAndProfile(
        announcement.id,
        MOCK_CURRENT_PROFILE_ID
      ) !== undefined,
  }));

  return <AnnouncementsList initialRows={rows} groupId={groupId} />;
}

export default function AnnouncementsPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">공지</h1>
      <Suspense>
        <AnnouncementsContent params={params} />
      </Suspense>
    </div>
  );
}
