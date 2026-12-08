import { createClient } from '@supabase/supabase-js';

// Set these in Vercel (Project Settings > Environment Variables) and in a local .env.
// VITE_SUPABASE_KEY is accepted too, for older .env files.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_KEY;

// null when not configured: the reviews page then falls back to src/data/reviews.json.
export const supabase = url && key ? createClient(url, key) : null;

export const REVIEW_IMAGES_BUCKET = 'review-images';
