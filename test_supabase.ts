import { createClient } from "@supabase/supabase-js";

async function main() {
  const url = process.env.VITE_SUPABASE_URL || "https://abcdef.supabase.co";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy";
  
  const client = createClient(url, key);
  try {
    const { data, error } = await client.auth.admin.listUsers();
    console.log("Success", error);
  } catch (e: any) {
    console.log("Exception:", e.message);
  }
}
main();
