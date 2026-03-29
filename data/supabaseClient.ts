import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xcypnpkgneruwnaquebt.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_XN8vO--z4M7Z7TZ9P2fBzQ_PWpuKB8w";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
