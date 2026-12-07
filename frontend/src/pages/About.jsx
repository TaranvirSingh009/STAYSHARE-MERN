import { Link } from "react-router-dom";

export default function About() {
  return (
    <article className="info-page">
      <span className="auth-eyebrow">A little more than a place to sleep</span>
      <h1>About StayShare</h1>
      <p className="lead">
        StayShare helps people find a place to stay, and gives verified guests a
        way to request a room-share partner for an eligible booking.
      </p>
      <div className="support-grid">
        <section>
          <h2>Find a place</h2>
          <p>
            Browse hotels, hostels, flats, and apartments across cities, compare
            nightly prices, and reserve available dates.
          </p>
        </section>
        <section>
          <h2>Share thoughtfully</h2>
          <p>
            Guests can apply to share a room with someone whose verified profile
            has a matching gender. The booking owner reviews each request.
          </p>
        </section>
        <section>
          <h2>Hosts stay in control</h2>
          <p>
            Hosts provide their listing details and contact information.
            Listings are reviewed before they appear to guests.
          </p>
        </section>
        <section>
          <h2>Clear and helpful</h2>
          <p>
            Bookings include a payment receipt, stay contact details when
            provided, and a path to StayShare support.
          </p>
        </section>
      </div>
      <p>
        Learn how accounts, bookings, reviews, and shared stays work in our{" "}
        <Link to="/user-agreement">User Agreement</Link>.
      </p>
      <Link className="btn-primary" to="/">
        Explore stays
      </Link>
    </article>
  );
}
