"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function deleteCmsPage(id: number) {
  const supabase = await createClient();
  
  const { error } = await supabase.from("cms_pages").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
  
  revalidatePath("/admin/cms");
  revalidatePath("/"); // To catch any public routing caches
}

export async function deleteSubscriptionPlan(id: number) {
  const supabase = await createClient();
  
  const { error } = await supabase.from("subscription_plans").delete().eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
  
  revalidatePath("/admin/plans");
  revalidatePath("/pricing");
}
