import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qtrifdixocvuubaemdtb.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0cmlmZGl4b2N2dXViYWVtZHRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3MjU0NTgsImV4cCI6MjA4NDMwMTQ1OH0.gUHv9A7ahwzCezVnNIhHQwzijmpMQVldTPEROfycPWA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

