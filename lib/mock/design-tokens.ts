import {
  BookOpenIcon,
  CircleDotIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import type { GroupType } from "@/lib/types/enums";

/**
 * 모임 유형(GroupType)별 디자인 토큰
 * - WCAG AA 명도 대비(4.5:1 이상)를 만족하도록 shade 700(라이트)/300(다크 대응 foreground) 조합 사용
 * - badge, 아이콘 배경, 텍스트 강조 등 모임 유형을 시각적으로 구분하는 모든 곳에서 이 상수를 사용한다
 */

/** 모임 유형별 한글 표시명 */
export const GROUP_TYPE_LABELS: Record<GroupType, string> = {
  study: "스터디",
  golf: "골프",
  social: "친목",
};

/** 모임 유형별 대표 아이콘 (lucide-react) */
export const GROUP_TYPE_ICONS: Record<GroupType, LucideIcon> = {
  study: BookOpenIcon,
  golf: CircleDotIcon,
  social: UsersIcon,
};

/**
 * 모임 유형별 색상 클래스 묶음
 * - badge: 배지/칩 등에 사용하는 배경+텍스트+보더 조합
 * - iconBg / iconText: 아이콘을 감싸는 원형 배경과 아이콘 색상
 * - solid: 강조 버튼 등에 사용하는 단색 배경(흰 텍스트 대비 AA 충족)
 */
export const GROUP_TYPE_COLORS: Record<
  GroupType,
  {
    badge: string;
    iconBg: string;
    iconText: string;
    solid: string;
  }
> = {
  study: {
    badge:
      "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-900",
    iconBg: "bg-blue-100 dark:bg-blue-950",
    iconText: "text-blue-700 dark:text-blue-300",
    solid: "bg-blue-700 text-white dark:bg-blue-600",
  },
  golf: {
    badge:
      "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-900",
    iconBg: "bg-green-100 dark:bg-green-950",
    iconText: "text-green-700 dark:text-green-300",
    solid: "bg-green-700 text-white dark:bg-green-600",
  },
  social: {
    badge:
      "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950 dark:text-orange-200 dark:border-orange-900",
    iconBg: "bg-orange-100 dark:bg-orange-950",
    iconText: "text-orange-700 dark:text-orange-300",
    solid: "bg-orange-700 text-white dark:bg-orange-600",
  },
};

/**
 * 정산 분담 상태(SettlementShareStatus)별 배지 색상
 * requested(요청됨) → paid_reported(입금보고) → confirmed(확인완료) 흐름
 */
export const SETTLEMENT_SHARE_STATUS_COLORS: Record<
  "requested" | "paid_reported" | "confirmed",
  string
> = {
  requested:
    "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
  paid_reported:
    "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-900",
  confirmed:
    "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-900",
};

/**
 * 알림 유형(NotificationType)별 아이콘 매핑은 각 화면에서 lucide-react를 직접 사용해도 무방하나,
 * 여러 화면(알림함/토스트)에서 재사용하기 위해 공통 상수로 둔다.
 */
export const NOTIFICATION_TYPE_LABELS: Record<
  "join_approved" | "announcement" | "settlement_request" | "owner_delegated",
  string
> = {
  join_approved: "가입 승인",
  announcement: "공지",
  settlement_request: "정산 요청",
  owner_delegated: "방장 위임",
};

/** 반응형 기준: 모바일 우선 컨테이너 최대 너비 (기존 auth 폼 패턴과 동일) */
export const MOBILE_CONTAINER_CLASS = "w-full max-w-sm mx-auto";

/** 접근성 기준: 버튼/터치 타겟 최소 높이(44px에 대응하는 Tailwind 클래스) */
export const TOUCH_TARGET_MIN_HEIGHT_CLASS = "min-h-11";
