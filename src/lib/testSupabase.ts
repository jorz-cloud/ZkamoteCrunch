import { supabase } from "./supabase";

export async function testSupabase() {
  const { error } = await supabase
    .from("products")
    .select("id")
    .limit(1);

  if (error) {
    console.error("Supabase connection error:", error.message);
    return;
  }

  console.log("Supabase connection successful!");
}