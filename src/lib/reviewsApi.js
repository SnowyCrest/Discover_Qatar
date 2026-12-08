import seed from '../data/reviews.json';
import { supabase, REVIEW_IMAGES_BUCKET } from './supabase';

// One interface, two backends:
//  - Supabase, when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set (see supabase/schema.sql)
//  - src/data/reviews.json plus this browser's localStorage, when they aren't
// Both return reviews shaped as { id, author, landmark, rating, text, images, date, comments: [...] }.

export const isRemote = Boolean(supabase);

// ---------- Supabase ----------

const REVIEW_COLUMNS = 'id, author, landmark, rating, body, images, created_at, comments(id, author, body, created_at)';

const fromRow = (row) => ({
  id: row.id,
  author: row.author,
  landmark: row.landmark,
  rating: row.rating,
  text: row.body,
  images: row.images ?? [],
  date: row.created_at,
  comments: (row.comments ?? [])
    .map((c) => ({ id: c.id, author: c.author, text: c.body, date: c.created_at }))
    .sort((a, b) => a.date.localeCompare(b.date)),
});

const uploadImage = async (dataUrl) => {
  const blob = await (await fetch(dataUrl)).blob();
  const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage
    .from(REVIEW_IMAGES_BUCKET)
    .upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' });
  if (error) throw error;
  return supabase.storage.from(REVIEW_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
};

const remote = {
  async list() {
    const { data, error } = await supabase
      .from('reviews')
      .select(REVIEW_COLUMNS)
      .order('created_at', { ascending: false })
      .limit(200)
      .abortSignal(AbortSignal.timeout(8000)); // fall back to sample reviews rather than hang
    if (error) throw error;
    return data.map(fromRow);
  },

  async addReview({ author, landmark, rating, text, images }) {
    const urls = await Promise.all(images.map(uploadImage));
    const { data, error } = await supabase
      .from('reviews')
      .insert({ author, landmark, rating, body: text, images: urls })
      .select(REVIEW_COLUMNS)
      .single();
    if (error) throw error;
    return fromRow(data);
  },

  async addComment(reviewId, { author, text }) {
    const { data, error } = await supabase
      .from('comments')
      .insert({ review_id: reviewId, author, body: text })
      .select('id, author, body, created_at')
      .single();
    if (error) throw error;
    return { id: data.id, author: data.author, text: data.body, date: data.created_at };
  },
};

// ---------- JSON + localStorage ----------

const STORAGE_KEY = 'dq-reviews-v1';

const readLocal = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return { reviews: parsed?.reviews ?? [], comments: parsed?.comments ?? {} };
  } catch {
    return { reviews: [], comments: {} };
  }
};

const writeLocal = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    throw new Error("Your browser storage is full, so this couldn't be saved.");
  }
};

const newId = (prefix) => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const today = () => new Date().toISOString().slice(0, 10);

export const sampleReviews = () => {
  const store = readLocal();
  return [...store.reviews, ...seed.reviews]
    .map((r) => ({ ...r, comments: [...r.comments, ...(store.comments[r.id] ?? [])] }))
    .sort((a, b) => b.date.localeCompare(a.date));
};

const local = {
  async list() {
    return sampleReviews();
  },

  async addReview(data) {
    const store = readLocal();
    const review = { id: newId('u'), date: today(), comments: [], ...data };
    writeLocal({ ...store, reviews: [review, ...store.reviews] });
    return review;
  },

  async addComment(reviewId, data) {
    const store = readLocal();
    const comment = { id: newId('c'), date: today(), ...data };
    writeLocal({
      ...store,
      comments: { ...store.comments, [reviewId]: [...(store.comments[reviewId] ?? []), comment] },
    });
    return comment;
  },
};

export const reviewsApi = isRemote ? remote : local;
export const localReviewsApi = local;
export const landmarks = seed.landmarks;
