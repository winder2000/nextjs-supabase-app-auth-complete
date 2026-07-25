import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { SetupProfileForm } from "./setup-profile-form";

async function SetupProfileGuard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/auth/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("name")
    .eq("id", user.id)
    .single();

  if (profile?.name) {
    redirect("/");
  }

  return <SetupProfileForm />;
}

export default function SetupProfilePage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Suspense>
          <SetupProfileGuard />
        </Suspense>
      </div>
    </div>
  );
}
