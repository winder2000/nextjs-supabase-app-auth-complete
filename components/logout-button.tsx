"use client";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
// TODO(MOCK AUTH — Supabase 연동 시 이 import와 아래 clearMockSession() 호출 삭제)
import { clearMockSession } from "@/lib/mock-auth/session";

export function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    clearMockSession(); // MOCK AUTH
    router.push("/auth/login");
    router.refresh();
  };

  return <Button onClick={logout}>Logout</Button>;
}
