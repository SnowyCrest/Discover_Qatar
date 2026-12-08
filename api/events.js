// Vercel serverless function: GET /api/events
// Fetches "Events in Doha, Qatar" from SerpApi's Google Events engine and returns a
// trimmed list for the home page. The API key stays on the server (SERPAPI_KEY env var,
// no VITE_ prefix so it is never bundled into the site).
//
// Responses are cached on Vercel's CDN for 12 hours, so the site makes about two
// SerpApi searches a day no matter how many people visit.

const QUERY = 'Events in Doha, Qatar';
const CACHE = 'public, s-maxage=43200, stale-while-revalidate=86400';

const normalize = (e, i) => {
  const tickets = (e.ticket_info || []).filter((t) => t.link);
  const ticket = tickets.find((t) => t.link_type === 'tickets') || null;
  return {
    id: e.event_token || `${e.title}-${i}`,
    title: e.title,
    startDate: e.date?.start_date || null, // e.g. "Dec 14"
    when: e.date?.when || null, // e.g. "Sun, Dec 14, 7 – 10 PM"
    venue: e.venue?.name || null,
    rating: e.venue?.rating || null,
    address: (e.address || []).join(', ') || null,
    description: e.description || null,
    image: e.image || e.thumbnail || null,
    link: e.link || tickets[0]?.link || null,
    ticketLink: ticket?.link || null,
    ticketSource: ticket?.source || null,
    price: e.price || null,
  };
};

export default async function handler(req, res) {
  const key = process.env.SERPAPI_KEY;
  if (!key) {
    res.status(500).json({ error: 'SERPAPI_KEY is not set' });
    return;
  }

  const url = new URL('https://serpapi.com/search.json');
  url.searchParams.set('engine', 'google_events');
  url.searchParams.set('q', QUERY);
  url.searchParams.set('api_key', key);

  try {
    const r = await fetch(url);
    const data = await r.json();
    if (!r.ok || data.error) throw new Error(data.error || `SerpApi ${r.status}`);

    const events = (data.events_results || []).slice(0, 12).map(normalize);
    res.setHeader('Cache-Control', CACHE);
    res.status(200).json({ query: QUERY, events });
  } catch (err) {
    // Short cache on errors so a SerpApi hiccup doesn't stick for 12 hours.
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    res.status(502).json({ error: err.message });
  }
}
