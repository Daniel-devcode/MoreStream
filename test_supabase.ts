import "dotenv/config";
import { createClient } from "@supabase/supabase-js";

try {
  let url = process.env.VITE_SUPABASE_URL || "";
  url = "https://tnlxenhhjmejzriczmsb.supabase.co/rest/v1?apikey=sb_publishable_REZI.../something";
  const key = "test";
  console.log("URL:", url);
  const supabase = createClient(url, key);
  
  supabase.auth.getSession().then((res) => console.log(res)).catch(err => console.log("error", err));
} catch (e) {
  console.log("Error:", e.message);
}
