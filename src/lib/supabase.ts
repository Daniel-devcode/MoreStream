import { createClient } from '@supabase/supabase-js';

let envUrl = ((import.meta as any).env.VITE_SUPABASE_URL || '').trim();
const envKey = ((import.meta as any).env.VITE_SUPABASE_ANON_KEY || '').trim();

if (!envUrl || !envKey) {
  console.warn("⚠️ Supabase credentials missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your config.");
}

// Check if user accidentally pasted a key into the URL field
if (envUrl.startsWith('sb_') || envUrl.startsWith('eyJ')) {
  console.error("⚠️ Invalid Supabase URL: It looks like you pasted an API Key into the URL field. Please use the Project URL (e.g. https://xyz.supabase.co)");
  envUrl = '';
} else if (envUrl) {
  // Clean up the URL if it contains /rest/v1/
  envUrl = envUrl.replace(/\/rest\/v1\/?$/, '');
  
  if (!envUrl.startsWith('http')) {
    if (envUrl.includes('.supabase.co')) {
      envUrl = `https://${envUrl}`;
    } else {
      envUrl = `https://${envUrl}.supabase.co`;
    }
  }
}

let validUrl = 'https://placeholder.supabase.co';
try {
  if (envUrl) {
    new URL(envUrl);
    validUrl = envUrl;
  }
} catch (err) {
  console.error("⚠️ Invalid Supabase URL provided. Using placeholder.", err);
}

export const supabase = createClient(
  validUrl,
  envKey || 'placeholder'
);
