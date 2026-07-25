"use client";

import { createClient } from "@/lib/supabase/client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function AdminLogoutButton() {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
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
