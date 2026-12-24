import { supabase } from "@/lib/supabase";

export async function saveUserData(
  dataKey: string,
  dataValue: unknown
) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be signed in to save your data.");
  }

  const { error } = await supabase
    .from("user_data")
    .upsert(
      {
        user_id: user.id,
        data_key: dataKey,
        data_value: dataValue,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,data_key" }
    );

  if (error) throw error;
}

export async function loadUserData(dataKey: string) {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be signed in to load your data.");
  }

  const { data, error } = await supabase
    .from("user_data")
    .select("data_value")
    .eq("user_id", user.id)
    .eq("data_key", dataKey)
    .maybeSingle();

  if (error) throw error;

  return data?.data_value ?? null;
}