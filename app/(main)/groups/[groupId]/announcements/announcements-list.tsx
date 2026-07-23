"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MOCK_CURRENT_PROFILE_ID } from "@/lib/mock/profiles";
import type { Announcement } from "@/lib/types/domain";
import { AnnouncementForm } from "./announcement-form";
import type { AnnouncementFormValues } from "@/lib/schemas/announcement-schema";

interface AnnouncementRow {
  announcement: Announcement;
  readCount: number;
  isReadByMe: boolean;
}

interface AnnouncementsListProps {
  initialRows: AnnouncementRow[];
  groupId: string;
}

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * 공지 작성/목록 화면 (F006/F007)
 * - 새 공지는 로컬 상태 맨 앞에 추가하고(작성일순 시뮬레이션), 작성자는 자동으로 읽음 처리한다
 * - 열람 시 자동 읽음 처리(F007)는 상세 Dialog를 여는 시점에 isReadByMe를 true로 전환하는 것으로 시뮬레이션한다
 */
export function AnnouncementsList({
  initialRows,
  groupId,
}: AnnouncementsListProps) {
  const [rows, setRows] = useState(initialRows);
  const [openId, setOpenId] = useState<string | null>(null);

  const handleCreate = (values: AnnouncementFormValues) => {
    const newAnnouncement: Announcement = {
      id: `announcement-local-${Date.now()}`,
      group_id: groupId,
      event_id: null,
      title: values.title,
      content: values.content,
      created_by: MOCK_CURRENT_PROFILE_ID,
      created_at: new Date().toISOString(),
    };
    setRows((prev) => [
      { announcement: newAnnouncement, readCount: 1, isReadByMe: true },
      ...prev,
    ]);
  };

  const handleOpen = (id: string) => {
    setOpenId(id);
    setRows((prev) =>
      prev.map((row) =>
        row.announcement.id === id && !row.isReadByMe
          ? { ...row, readCount: row.readCount + 1, isReadByMe: true }
          : row
      )
    );
  };

  const openRow = rows.find((row) => row.announcement.id === openId);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <AnnouncementForm onSubmitValues={handleCreate} />
      </div>

      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">등록된 공지가 없습니다.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {rows.map((row) => (
            <Card
              key={row.announcement.id}
              className="cursor-pointer transition-colors hover:bg-accent/50"
              onClick={() => handleOpen(row.announcement.id)}
            >
              <CardContent className="flex flex-col gap-1 p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium">{row.announcement.title}</p>
                  {!row.isReadByMe && (
                    <Badge variant="outline" className="shrink-0 text-xs">
                      안읽음
                    </Badge>
                  )}
                </div>
                <p className="line-clamp-1 text-sm text-muted-foreground">
                  {row.announcement.content}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{formatDate(row.announcement.created_at)}</span>
                  <span>읽음 {row.readCount}명</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog
        open={openId !== null}
        onOpenChange={(next) => !next && setOpenId(null)}
      >
        <DialogContent>
          {openRow && (
            <>
              <DialogHeader>
                <DialogTitle>{openRow.announcement.title}</DialogTitle>
              </DialogHeader>
              <p className="whitespace-pre-wrap text-sm">
                {openRow.announcement.content}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatDate(openRow.announcement.created_at)} · 읽음{" "}
                {openRow.readCount}명
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
