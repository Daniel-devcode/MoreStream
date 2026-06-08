import { createClient } from "@supabase/supabase-js";

async function main() {
  let url = process.env.VITE_SUPABASE_URL || "";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  
  const urlObj = new URL(url);
  url = urlObj.origin;

  const client = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false }});
  try {
    const { data, error } = await client.auth.admin.listUsers();
    console.log("Success", error);
  } catch (e: any) {
    console.log("Exception:", e.message);
  }
}
main();
