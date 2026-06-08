import 'dotenv/config';

console.log("URL:", process.env.VITE_SUPABASE_URL);
console.log("Service Key:", process.env.SUPABASE_SERVICE_ROLE_KEY?.substring(0, 15));
