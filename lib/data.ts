import { getSupabase } from "./supabase";
import type { Service, Staff } from "./types";

export async function getServices(): Promise<Service[]> {
  const { data, error } = await getSupabase()
    .from("services")
    .select("id, name, category, description, duration_min, price_cents")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw new Error(`Could not load services: ${error.message}`);
  return data as Service[];
}

export async function getStaff(): Promise<Staff[]> {
  const { data, error } = await getSupabase()
    .from("staff")
    .select("id, name, role, bio")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw new Error(`Could not load staff: ${error.message}`);
  return data as Staff[];
}
