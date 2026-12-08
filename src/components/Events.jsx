import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { handleImageError, FALLBACK_IMAGE } from '../lib/images';
import './Events.css';

// Served by api/events.js (SerpApi Google Events, cached for 12 hours on Vercel).
const API_URL = '/api/events';
const CALENDAR_URL = 'https://visitqatar.com/intl-en/events-calendar';

// SerpApi gives start dates like "Dec 14".
const splitDate = (startDate) => {
  const [month, day] = (startDate || '').split(' ');
  return month && day ? { month, day } : null;
};

const SkeletonCard = () => (
  <li className="event-card event-card--skeleton" aria-hidden="true">
    <div className="event-card__media" />
    <div className="event-card__body">
      <span className="event-skel event-skel--title" />
      <span className="event-skel" />
      <span className="event-skel event-skel--short" />
    </div>
  </li>
);

const EventCard = ({ ev }) => {
  const date = splitDate(ev.startDate);
  const detailsLink = ev.link && ev.link !== ev.ticketLink ? ev.link : null;

  return (
    <li className="event-card">
      <div className="event-card__media">
        <img src={ev.image || FALLBACK_IMAGE} alt="" loading="lazy" onError={handleImageError} />
        {date && (
          <span className="event-card__date">
            <span className="event-card__day">{date.day}</span>
            <span className="event-card__month">{date.month}</span>
          </span>
        )}
        {ev.price && <span className="event-card__price">{ev.price}</span>}
      </div>

      <div className="event-card__body">
        <h3 className="event-card__title">{ev.title}</h3>
        {ev.when && <p className="event-card__when">{ev.when}</p>}

        {(ev.venue || ev.address) && (
          <div className="event-card__where">
            {ev.venue && (
              <p className="event-card__venue">
                {ev.venue}
                {ev.rating && <span className="event-card__rating" aria-label={`Rated ${ev.rating} out of 5`}>★ {ev.rating}</span>}
              </p>
            )}
            {ev.address && <p className="event-card__address">{ev.address}</p>}
          </div>
        )}

        {ev.description && <p className="event-card__desc">{ev.description}</p>}

        {(ev.ticketLink || detailsLink) && (
          <div className="event-card__actions">
            {ev.ticketLink && (
              <a href={ev.ticketLink} target="_blank" rel="noopener noreferrer" className="event-btn event-btn--primary">
                Get tickets{ev.ticketSource ? ` on ${ev.ticketSource}` : ''}
              </a>
            )}
            {detailsLink && (
              <a href={detailsLink} target="_blank" rel="noopener noreferrer" className="event-btn">
                Event details
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
};

EventCard.propTypes = {
  ev: PropTypes.shape({
    title: PropTypes.string.isRequired,
    startDate: PropTypes.string,
    when: PropTypes.string,
    venue: PropTypes.string,
    rating: PropTypes.number,
    address: PropTypes.string,
    description: PropTypes.string,
    image: PropTypes.string,
    link: PropTypes.string,
    ticketLink: PropTypes.string,
    ticketSource: PropTypes.string,
    price: PropTypes.string,
  }).isRequired,
};

const Events = () => {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  useEffect(() => {
    const controller = new AbortController();
    fetch(API_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.statusText))))
      .then((data) => {
        setEvents(data.events || []);
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });
    return () => controller.abort();
  }, []);

  if (status === 'error' || (status === 'ready' && events.length === 0)) {
    return (
      <div className="events">
        <div className="events__empty">
          <p>Upcoming events couldn&apos;t be loaded right now.</p>
          <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="event-btn event-btn--primary">
            See the Visit Qatar events calendar
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="events">
      <ul className="events__list" aria-busy={status === 'loading'}>
        {status === 'loading'
          ? [0, 1, 2].map((i) => <SkeletonCard key={i} />)
          : events.map((ev) => <EventCard key={ev.id} ev={ev} />)}
      </ul>
      {status === 'ready' && <p className="events__source">Listings from Google Events</p>}
    </div>
  );
};

export default Events;
