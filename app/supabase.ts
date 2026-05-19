import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://hguyoxqugxcbiolghbkg.supabase.co";
const supabaseKey = "sb_publishable_1EFqv6TlCJv33f_lyh1NWQ_ZTwEoq3O";

export const supabase = createClient(supabaseUrl, supabaseKey);