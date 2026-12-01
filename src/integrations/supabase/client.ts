import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

// Cliente nulo si faltan las variables, para que la app arranque igualmente.
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;
