import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kfipxkwatvdpdtudrqqb.supabase.co";

const supabaseKey = "sb_publishable_r-Vyz6YuFqwSPMEqkITwcg_sFA7SSVI";

export const supabase = createClient(supabaseUrl, supabaseKey);
