"use client";

import { createClient } from "@/lib/supabase/client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
// TODO(MOCK AUTH — Supabase 연동 시 이 import와 아래 clearMockSession() 호출 삭제)
import { clearMockSession } from "@/lib/mock-auth/session";

export function AdminLogoutButton() {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    clearMockSession(); // MOCK AUTH
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-neutral-100"
    >
      <LogOut size={18} strokeWidth={2} />
      로그아웃
    </button>
  );
}
