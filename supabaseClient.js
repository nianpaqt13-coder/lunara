import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jtfqyuhpqzdqagpedfad.supabase.co";

const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0ZnF5dWhwcXpkcWFncGVkZmFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MTM5MzQsImV4cCI6MjA5MzQ4OTkzNH0.quHlYt5qCEY5__qX1iHjw17EuLs1Ru12QLuJopBP11A";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);