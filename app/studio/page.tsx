import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { StudioLayout } from "@/components/studio/studio-layout"

export default async function StudioPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect("/auth/login")
  }

  return <StudioLayout />
}