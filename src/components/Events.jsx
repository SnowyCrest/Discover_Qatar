import { useEffect, useState } from 'react';
import fallback from '../data/events-fallback.json';
import { handleImageError } from '../lib/images';
import './Events.css';

// Qatar Open Data portal, "Event and Webinars" dataset (Explore API v2.1, CORS enabled).
const API_URL =
  'https://www.data.gov.qa/api/explore/v2.1/catalog/datasets/event-and-webinars/records?limit=20&order_by=date%20desc';
// The dataset stores only a file name in `image`; the portal serves the files from here.
const IMAGE_BASE = 'https://www.data.gov.qa/assets/theme_image/';

// Names look like "Driving Collaboration ,Qatar's Entity Engagement Plan..." — split into title and subtitle.
const splitName = (name = '') => {
  const [title, ...rest] = name.split(/\s*,\s*/);
  return { title: title.trim(), subtitle: rest.join(', ').trim() };
};

const toEvent = (r, i) => ({
  id: `${r.date}-${i}`,
  ...splitName(r.name),
  type: r.type,
  description: r.description,
  location: r.localisation,
  date: r.date,
  image: r.image ? (r.image.startsWith('http') ? r.image : IMAGE_BASE + r.image) : null,
  link: r.link,
});

const sortByDate = (list) => [...list].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

const dateParts = (iso) => {
  const d = new Date(`${iso}T00:00:00`);
  return {
    day: d.toLocaleDateString('en-GB', { day: 'numeric' }),
    month: d.toLocaleDateString('en-GB', { month: 'short' }),
    year: d.getFullYear(),
    isPast: d < new Date(new Date().toDateString()),
  };
};

const Events = () => {
  const [events, setEvents] = useState(() => sortByDate(fallback.results.map(toEvent)));
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(API_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.statusText))))
      .then((data) => {
        if (data.results?.length) {
          setEvents(sortByDate(data.results.map(toEvent)));
          setIsLive(true);
        }
      })
      .catch(() => {}); // keep the bundled snapshot
    return () => controller.abort();
  }, []);

  return (
    <div className="events">
      <ul className="events__list">
        {events.map((ev) => {
          const d = ev.date ? dateParts(ev.date) : null;
          return (
            <li key={ev.id} className="event-card">
              <div className="event-card__media">
                {ev.image ? (
                  <img src={ev.image} alt="" loading="lazy" onError={handleImageError} />
                ) : (
                  <div className="event-card__placeholder" aria-hidden="true" />
                )}
                {d && (
                  <time className="event-card__date" dateTime={ev.date}>
                    <span className="event-card__day">{d.day}</span>
                    <span>{d.month} {d.year}</span>
                  </time>
                )}
              </div>
              <div className="event-card__body">
                <p className="event-card__type">
                  {ev.type}
                  {d?.isPast && <span className="event-card__past">Past event</span>}
                </p>
                <h3 className="event-card__title">{ev.title}</h3>
                {ev.subtitle && <p className="event-card__subtitle">{ev.subtitle}</p>}
                {ev.description && <p className="event-card__desc">{ev.description}</p>}
                <div className="event-card__foot">
                  {ev.location && <span className="event-card__place">{ev.location}</span>}
                  {ev.link && (
                    <a href={ev.link} target="_blank" rel="noopener noreferrer" className="event-card__link">
                      Read more
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="events__source">
        Source:{' '}
        <a href="https://www.data.gov.qa/explore/dataset/event-and-webinars/" target="_blank" rel="noopener noreferrer">
          Qatar Open Data portal
        </a>
        {!isLive && ' (saved copy)'}
      </p>
    </div>
  );
};

export default Events;
