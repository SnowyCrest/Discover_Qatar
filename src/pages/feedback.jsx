import { useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import PropTypes from "prop-types"
import { reviewsApi, localReviewsApi, landmarks, isRemote } from "../lib/reviewsApi"
import { handleImageError } from "../lib/images"
import "../styles/reviews.css"

// Reviews load from Supabase when it's configured, otherwise from
// src/data/reviews.json (see src/lib/reviewsApi.js).
const MAX_IMAGES = 4

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })

// Shrink photos before upload: faster on mobile data and kinder to storage.
const resizeImage = (file, maxSide = 1000) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
        const canvas = document.createElement("canvas")
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL("image/jpeg", 0.8))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })

const Stars = ({ value, size = "md" }) => (
  <span className={`rv-stars rv-stars--${size}`} role="img" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <span key={n} aria-hidden="true" className={n <= value ? "is-on" : ""}>★</span>
    ))}
  </span>
)
Stars.propTypes = { value: PropTypes.number.isRequired, size: PropTypes.string }

const StarInput = ({ value, onChange }) => {
  const [hover, setHover] = useState(0)
  const labels = ["", "Poor", "Fair", "Good", "Very good", "Excellent"]
  const shown = hover || value
  return (
    <div className="rv-starinput">
      <div role="radiogroup" aria-label="Rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            className={n <= shown ? "is-on" : ""}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
          >
            ★
          </button>
        ))}
      </div>
      <span className="rv-starinput__label">{shown ? labels[shown] : "Tap a star"}</span>
    </div>
  )
}
StarInput.propTypes = { value: PropTypes.number.isRequired, onChange: PropTypes.func.isRequired }

// Shared shell for the review drawer and the write-a-review sheet.
const Overlay = ({ label, onClose, variant, children }) => {
  const panelRef = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeRef.current()
    document.addEventListener("keydown", onKey)
    const previous = document.activeElement
    panelRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      previous?.focus?.()
    }
  }, [])

  // Portal to <body>: the page wrapper is transformed, which would break position: fixed.
  return createPortal(
    <div className="rv-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panelRef}
        className={`rv-panel rv-panel--${variant}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        <button type="button" className="rv-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}
Overlay.propTypes = {
  label: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(["drawer", "sheet"]).isRequired,
  children: PropTypes.node,
}

const ReviewCard = ({ review, onOpen }) => (
  <article className="rv-card">
    <button type="button" className="rv-card__hit" onClick={onOpen} aria-label={`Read ${review.author}'s review of ${review.landmark}`} />
    {review.images[0] && (
      <img
        className="rv-card__img"
        src={review.images[0]}
        alt=""
        loading="lazy"
        onError={handleImageError}
      />
    )}
    <div className="rv-card__body">
      <h3 className="rv-card__place">{review.landmark}</h3>
      <div className="rv-card__meta">
        <Stars value={review.rating} />
        <time dateTime={review.date}>{formatDate(review.date)}</time>
      </div>
      <p className="rv-card__text">{review.text}</p>
      <div className="rv-card__foot">
        <span>{review.author}</span>
        <span>
          {review.comments.length === 0
            ? "No comments yet"
            : `${review.comments.length} comment${review.comments.length > 1 ? "s" : ""}`}
          {review.images.length > 1 && `, ${review.images.length} photos`}
        </span>
      </div>
    </div>
  </article>
)
ReviewCard.propTypes = { review: PropTypes.object.isRequired, onOpen: PropTypes.func.isRequired }

const ReviewDrawer = ({ review, onClose, onAddComment }) => {
  const [index, setIndex] = useState(0)
  const [name, setName] = useState("")
  const [text, setText] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const count = review.images.length

  const submit = async (e) => {
    e.preventDefault()
    if (!text.trim() || busy) return
    setBusy(true)
    setError("")
    try {
      await onAddComment(review.id, { author: name.trim() || "Guest", text: text.trim() })
      setText("")
    } catch (err) {
      setError(err.message || "Your comment couldn't be posted. Try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Overlay label={`${review.landmark} review`} onClose={onClose} variant="drawer">
      {count > 0 && (
        <div className="rv-gallery">
          <img key={index} src={review.images[index]} alt={`Photo ${index + 1} of ${count} from ${review.landmark}`} onError={handleImageError} />
          {count > 1 && (
            <>
              <button type="button" className="rv-gallery__nav rv-gallery__nav--prev" aria-label="Previous photo" onClick={() => setIndex((index - 1 + count) % count)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" className="rv-gallery__nav rv-gallery__nav--next" aria-label="Next photo" onClick={() => setIndex((index + 1) % count)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
              <span className="rv-gallery__count">{index + 1} / {count}</span>
            </>
          )}
        </div>
      )}

      <div className="rv-drawer__body">
        <h2 className="rv-drawer__place">{review.landmark}</h2>
        <div className="rv-card__meta">
          <Stars value={review.rating} size="lg" />
          <span>{review.author}, {formatDate(review.date)}</span>
        </div>
        <p className="rv-drawer__text">{review.text}</p>

        <section className="rv-comments" aria-label="Comments">
          <h3>{review.comments.length ? `Comments (${review.comments.length})` : "Comments"}</h3>
          {review.comments.length === 0 ? (
            <p className="rv-empty-note">No comments yet. Ask a question or add a tip.</p>
          ) : (
            <ul>
              {review.comments.map((c) => (
                <li key={c.id}>
                  <div className="rv-comment__head">
                    <strong>{c.author}</strong>
                    <time dateTime={c.date}>{formatDate(c.date)}</time>
                  </div>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          )}

          <form className="rv-comment-form" onSubmit={submit}>
            <label className="rv-visually-hidden" htmlFor="rv-comment-name">Your name</label>
            <input id="rv-comment-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" maxLength={40} />
            <label className="rv-visually-hidden" htmlFor="rv-comment-text">Comment</label>
            <textarea id="rv-comment-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment" rows={3} maxLength={500} />
            {error && <p className="rv-form__error" role="alert">{error}</p>}
            <button type="submit" className="rv-btn rv-btn--primary" disabled={!text.trim() || busy}>
              {busy ? "Posting..." : "Post comment"}
            </button>
          </form>
        </section>
      </div>
    </Overlay>
  )
}
ReviewDrawer.propTypes = {
  review: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  onAddComment: PropTypes.func.isRequired,
}

const ReviewForm = ({ landmarks, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0)
  const [landmark, setLandmark] = useState("")
  const [author, setAuthor] = useState("")
  const [text, setText] = useState("")
  const [images, setImages] = useState([])
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const addImages = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, MAX_IMAGES - images.length)
    e.target.value = ""
    try {
      const resized = await Promise.all(files.map((f) => resizeImage(f)))
      setImages((prev) => [...prev, ...resized])
    } catch {
      setError("One of those files couldn't be read. Try a JPG or PNG.")
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    if (!rating) return setError("Choose a star rating.")
    if (!landmark) return setError("Choose the place you visited.")
    if (text.trim().length < 20) return setError("Write at least 20 characters so others get a feel for the place.")
    setBusy(true)
    setError("")
    try {
      await onSubmit({ rating, landmark, author: author.trim() || "Guest", text: text.trim(), images })
    } catch (err) {
      setError(err.message || "Your review couldn't be posted. Try again.")
      setBusy(false)
    }
  }

  return (
    <Overlay label="Write a review" onClose={onClose} variant="sheet">
      <form className="rv-form" onSubmit={submit} noValidate>
        <h2>Write a review</h2>
        <p className="rv-form__lede">Share what you&apos;d tell a friend before they go.</p>

        <div className="rv-field">
          <span className="rv-field__label">Your rating</span>
          <StarInput value={rating} onChange={(n) => { setRating(n); setError("") }} />
        </div>

        <div className="rv-field">
          <label className="rv-field__label" htmlFor="rv-landmark">Place</label>
          <select id="rv-landmark" value={landmark} onChange={(e) => { setLandmark(e.target.value); setError("") }}>
            <option value="">Choose a place</option>
            {landmarks.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        <div className="rv-field">
          <label className="rv-field__label" htmlFor="rv-author">Your name</label>
          <input id="rv-author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Shown on your review (optional)" maxLength={40} />
        </div>

        <div className="rv-field">
          <label className="rv-field__label" htmlFor="rv-text">Your review</label>
          <textarea id="rv-text" value={text} onChange={(e) => { setText(e.target.value); setError("") }} rows={5} maxLength={1200} placeholder="What stood out? Any tips on timing, tickets or getting there?" />
        </div>

        <div className="rv-field">
          <span className="rv-field__label">Photos <span className="rv-field__hint">up to {MAX_IMAGES}</span></span>
          <div className="rv-uploads">
            {images.map((src, i) => (
              <div key={i} className="rv-uploads__thumb">
                <img src={src} alt={`Upload ${i + 1}`} />
                <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => setImages(images.filter((_, j) => j !== i))}>×</button>
              </div>
            ))}
            {images.length < MAX_IMAGES && (
              <label className="rv-uploads__add">
                <input type="file" accept="image/*" multiple onChange={addImages} />
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                <span>Add photos</span>
              </label>
            )}
          </div>
        </div>

        {error && <p className="rv-form__error" role="alert">{error}</p>}

        <div className="rv-form__actions">
          <button type="button" className="rv-btn rv-btn--ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="rv-btn rv-btn--primary" disabled={busy}>
            {busy ? "Posting..." : "Post review"}
          </button>
        </div>
      </form>
    </Overlay>
  )
}
ReviewForm.propTypes = {
  landmarks: PropTypes.arrayOf(PropTypes.string).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
}

const Reviews = ({ onBackClick }) => {
  const [reviews, setReviews] = useState([])
  const [status, setStatus] = useState("loading") // loading | ready
  const [api, setApi] = useState(() => reviewsApi)
  const [filter, setFilter] = useState("all")
  const [sort, setSort] = useState("newest")
  const [openId, setOpenId] = useState(null)
  const [isWriting, setIsWriting] = useState(false)
  const [notice, setNotice] = useState("")

  useEffect(() => {
    let cancelled = false
    reviewsApi
      .list()
      .catch(async () => {
        // Database unreachable or not set up yet: show the sample reviews instead.
        if (isRemote) setNotice("Live reviews couldn't be loaded, so you're seeing sample reviews. Anything you post now is saved in this browser only.")
        setApi(() => localReviewsApi)
        return localReviewsApi.list()
      })
      .then((list) => {
        if (cancelled) return
        setReviews(list)
        setStatus("ready")
      })
    return () => { cancelled = true }
  }, [])

  const visible = useMemo(() => {
    const list = filter === "all" ? reviews : reviews.filter((r) => r.landmark === filter)
    return [...list].sort((a, b) =>
      sort === "highest" ? b.rating - a.rating || b.date.localeCompare(a.date) : b.date.localeCompare(a.date)
    )
  }, [reviews, filter, sort])

  const average = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0
  const reviewed = landmarks.filter((l) => reviews.some((r) => r.landmark === l))
  const openReview = reviews.find((r) => r.id === openId)

  const addReview = async (data) => {
    const review = await api.addReview(data)
    setReviews((prev) => [review, ...prev])
    setIsWriting(false)
    setFilter("all")
    setSort("newest")
    setOpenId(review.id)
  }

  const addComment = async (reviewId, data) => {
    const comment = await api.addComment(reviewId, data)
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, comments: [...r.comments, comment] } : r))
    )
  }

  return (
    <div className="page-container rv-page">
      <header className="rv-hero">
        <div className="rv-hero__inner">
          <a href="#" className="rv-back" onClick={(e) => { e.preventDefault(); onBackClick() }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            Home
          </a>
          <div className="rv-hero__row">
            <div>
              <h1>Visitor reviews</h1>
              <p className="rv-hero__summary">
                {status === "loading" ? (
                  <span>Loading reviews...</span>
                ) : reviews.length === 0 ? (
                  <span>No reviews yet. Yours could be the first.</span>
                ) : (
                  <>
                    <span className="rv-hero__score">{average.toFixed(1)}</span>
                    <Stars value={Math.round(average)} />
                    <span>from {reviews.length} review{reviews.length > 1 ? "s" : ""} of {reviewed.length} place{reviewed.length > 1 ? "s" : ""} in Qatar</span>
                  </>
                )}
              </p>
            </div>
            <button type="button" className="rv-btn rv-btn--light" onClick={() => setIsWriting(true)}>
              Write a review
            </button>
          </div>
        </div>
      </header>

      <main className="rv-main">
        <div className="rv-toolbar">
          <div className="rv-chips" role="group" aria-label="Filter by place">
            <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All places</button>
            {reviewed.map((l) => (
              <button key={l} type="button" aria-pressed={filter === l} onClick={() => setFilter(l)}>{l}</button>
            ))}
          </div>
          <label className="rv-sort">
            <span>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="highest">Highest rated</option>
            </select>
          </label>
        </div>

        {notice && <p className="rv-notice" role="status">{notice}</p>}

        {status === "loading" ? (
          <div className="rv-grid" aria-hidden="true">
            {[0, 1, 2].map((i) => <div key={i} className="rv-card rv-card--skeleton" />)}
          </div>
        ) : visible.length === 0 ? (
          <div className="rv-empty">
            <p>{filter === "all" ? "No reviews yet." : `No reviews for ${filter} yet.`}</p>
            <button type="button" className="rv-btn rv-btn--primary" onClick={() => setIsWriting(true)}>Be the first to review it</button>
          </div>
        ) : (
          <div className="rv-grid">
            {visible.map((r) => <ReviewCard key={r.id} review={r} onOpen={() => setOpenId(r.id)} />)}
          </div>
        )}
      </main>

      {openReview && <ReviewDrawer key={openReview.id} review={openReview} onClose={() => setOpenId(null)} onAddComment={addComment} />}
      {isWriting && <ReviewForm landmarks={landmarks} onClose={() => setIsWriting(false)} onSubmit={addReview} />}
    </div>
  )
}

Reviews.propTypes = {
  onBackClick: PropTypes.func.isRequired,
}

export default Reviews
