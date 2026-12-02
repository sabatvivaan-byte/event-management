import { Link } from "react-router-dom"

export function BrandMark({ light = false }) {
  return (
    <Link className={`brand-mark${light ? " brand-mark--light" : ""}`} to="/" aria-label="Yashraj Events home">
      <span className="brand-mark__symbol" aria-hidden="true">
        <svg viewBox="0 0 38 38" fill="none">
          <path d="M7 33V18.5C7 11.6 12.6 6 19.5 6S32 11.6 32 18.5V33" />
          <path d="M12 33V19a7.5 7.5 0 0 1 15 0v14" />
          <path d="M7 33h25" />
          <circle cx="24.5" cy="21" r="1.2" />
        </svg>
      </span>
      <span className="brand-mark__type">
        <span className="brand-mark__name">Yashraj Events</span>
        <span className="brand-mark__subline">Event Management</span>
      </span>
    </Link>
  )
}
