
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { photos, accommodation } from '../data/resort';
import { events } from '../data/experiences';
import { socialLinks } from '../data/socialLinks';

const today = new Date().toISOString().slice(0, 10);

export function Notice() {
  return (
    <div className="notice">
      ✦ Concept experience — imagery, resort information, events and prices are illustrative pending resort approval.
    </div>
  );
}

// IMPORTANT: Exported so App.jsx can use it on all internal pages.
export function PageHero({
  label,
  title,
  copy,
  image = photos.hero
}) {
  return (
    <section
      className="page-hero"
      style={{ '--image': 'url(' + image + ')' }}
    >
      <small>{label}</small>
      <h1>{title}</h1>
      {copy && <p>{copy}</p>}
      <span className="photo-note">DEMONSTRATION IMAGE</span>
    </section>
  );
}

export function Search() {
  let [f, F] = useState({
    in: '',
    out: '',
    adults: '2 adults',
    type: 'Any stay'
  });

  let [err, E] = useState('');
  let nav = useNavigate();

  let set = (k, v) => F({ ...f, [k]: v });

  return (
    <form
      className="search"
      onSubmit={e => {
        e.preventDefault();

        let d = [
          ...e.currentTarget.querySelectorAll('input[type=date]')
        ];

        let sel = [
          ...e.currentTarget.querySelectorAll('select')
        ];

        let search = {
          ...f,
          in: d[0].value,
          out: d[1].value,
          adults: sel[0].value,
          type: sel[1].value
        };

        if (
          !search.in ||
          !search.out ||
          search.out <= search.in
        ) {
          E('Choose a check-out date after your check-in date.');
          return;
        }

        E('');
        sessionStorage.setItem(
          'ew-search',
          JSON.stringify(search)
        );

        nav('/booking/results');
      }}
    >
      <label>
        CHECK IN
        <input
          required
          type="date"
          min={today}
          value={f.in}
          onChange={e => set('in', e.target.value)}
        />
      </label>

      <label>
        CHECK OUT
        <input
          required
          type="date"
          min={f.in || today}
          value={f.out}
          onChange={e => set('out', e.target.value)}
        />
      </label>

      <label>
        GUESTS
        <select
          value={f.adults}
          onChange={e => set('adults', e.target.value)}
        >
          {[1, 2, 3, 4, 5, 6].map(n => (
            <option key={n}>{n} adults</option>
          ))}
        </select>
      </label>

      <label>
        STAY TYPE
        <select
          value={f.type}
          onChange={e => set('type', e.target.value)}
        >
          {['Any stay', 'Chalet', 'Cottage', 'Camping'].map(n => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>

      <button className="btn dark">
        Find your stay →
      </button>

      {err && (
        <span className="error search-error">{err}</span>
      )}
    </form>
  );
}

export function Home() {
  return (
    <>
      <section
        className="hero"
        style={{ '--image': 'url(' + photos.hero + ')' }}
      >
        <div className="hero-content">
          <small>HARTBEESPOORT · SOUTH AFRICA</small>

          <h1>
            Escape into<br />
            <i>something extraordinary.</i>
          </h1>

          <p>
            Discover the beauty of nature, unforgettable experiences
            and the comfort of a getaway at Eagle Waters Wildlife Resort.
          </p>

          <div className="actions">
            <Link className="btn gold" to="/experiences">
              Explore the resort ↗
            </Link>

            <Link className="text-link" to="/booking">
              Book your stay →
            </Link>
          </div>
        </div>

        <span className="photo-note">
          IMAGE FOR DEMONSTRATION PURPOSES
        </span>

        <a className="scroll" href="#intro">
          SCROLL TO DISCOVER ↓
        </a>
      </section>

      <div className="search-wrap">
        <Search />
      </div>

      <section id="intro" className="intro section">
        <div>
          <small>THE EAGLE WATERS FEELING</small>

          <h2>
            More than a getaway.<br />
            <i>A feeling you take home.</i>
          </h2>

          <p>
            A chance to slow down, find your rhythm and spend your
            time well. Imagine open skies, days shaped by the outdoors
            and evenings that linger a little longer.
          </p>

          <small className="subtle">
            Proposed concept copy pending client review.
          </small>

          <Link className="text-link" to="/about">
            Get to know us →
          </Link>
        </div>

        <img
          src={photos.lake}
          alt="Illustrative landscape"
          loading="lazy"
        />

        <span className="seal">
          NATURE<br />CALLING
        </span>
      </section>

      <section className="section sand">
        <Heading
          kicker="A PLACE TO LAND"
          title={<>Stay a little <i>longer.</i></>}
          copy="Explore proposed stay concepts, subject to resort confirmation."
          link="Explore stays"
          to="/accommodation"
        />

        <div className="stay-grid">
          {accommodation.slice(0, 2).map((a, i) => (
            <StayCard a={a} n={i + 1} key={a.slug} />
          ))}
        </div>

        <p className="subtle centered">
          Categories, facilities, capacities and illustrative prices
          are unverified demonstration content.
        </p>
      </section>

      <section className="split">
        <img
          src={photos.landscape}
          alt="Illustrative open landscape"
          loading="lazy"
        />

        <div>
          <small>MAKE THE DAY YOURS</small>

          <h2>
            Out here,<br />
            <i>every moment</i><br />
            opens up.
          </h2>

          <p>
            Suggested ways to experience the landscape.
            Facilities and activities are illustrative.
          </p>

          <Link className="btn outline" to="/experiences">
            Explore experiences →
          </Link>
        </div>
      </section>

      <section className="section">
        <Heading
          kicker="A REASON TO GATHER"
          title={<>Good things <i>happen here.</i></>}
          copy="Imagine a calendar made for golden evenings and time together."
          link="See all events"
          to="/events"
        />

        <div className="feature-event">
          <img
            src={events[0].image}
            alt="Fictional demonstration event"
          />

          <div>
            <small>FEATURED FICTIONAL EVENT</small>
            <h2>{events[0].name}</h2>
            <p>{events[0].description}</p>
            <p>{events[0].date} · Venue pending confirmation</p>

            <Link
              className="text-link"
              to={'/events/' + events[0].slug}
            >
              Discover this event →
            </Link>
          </div>
        </div>
      </section>

      <section className="section sand">
        <Heading
          kicker="A WINDOW INTO THE WILD"
          title={<>Little moments. <i>Wide open spaces.</i></>}
          link="Explore gallery"
          to="/gallery"
        />

        <GalleryStrip />
      </section>

      <section className="why">
        <small>THE ART OF GETTING AWAY</small>

        <h2>
          Space to breathe.<br />
          <i>Time to be.</i>
        </h2>

        <div>
          {[
            ['01', 'Nature leads', 'Find a little more sky, stillness and room to explore.'],
            ['02', 'Time together', 'Make space for the people and moments that matter.'],
            ['03', 'Your own rhythm', 'Let the days unfold at a pace that feels like yours.']
          ].map(x => (
            <article key={x[0]}>
              <small>{x[0]}</small>
              <h3>{x[1]}</h3>
              <p>{x[2]}</p>
            </article>
          ))}
        </div>

        <p className="subtle">
          Proposed brand sentiment, not guest testimonials.
        </p>
      </section>

      <section className="quote">
        <span>“</span>

        <blockquote>
          Some places remind you what a full breath feels like.
        </blockquote>

        <small>
          DEMONSTRATION BRAND SENTIMENT · NOT A TESTIMONIAL
        </small>
      </section>

      <section className="section social-section">
        <div>
          <small>FOLLOW THE FEELING</small>

          <h2>
            A little more<br />
            <i>out here.</i>
          </h2>

          <p>
            Resort-approved social stories will be added when available.
          </p>

          {socialLinks.map(x => (
            <span className="social" key={x.name}>
              {x.name}
            </span>
          ))}
        </div>

        <GalleryStrip />
      </section>

      <CTA />
    </>
  );
}

export function Heading({ kicker, title, copy, link, to }) {
  return (
    <div className="heading">
      <div>
        <small>{kicker}</small>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>

      {link && (
        <Link className="text-link" to={to}>
          {link} →
        </Link>
      )}
    </div>
  );
}

export function StayCard({ a, n }) {
  return (
    <article className="stay-card">
      <Link to={'/accommodation/' + a.slug}>
        <div className="stay-img">
          <img
            src={a.image}
            alt={'Illustrative image for ' + a.name}
            loading="lazy"
          />

          <span>0{n}</span>
          <small>ILLUSTRATIVE STAY</small>
        </div>

        <div className="stay-title">
          <div>
            <small>
              {a.type.toUpperCase()} · UP TO {a.capacity} GUESTS
            </small>

            <h3>{a.name}</h3>
            <p>{a.tag}</p>
          </div>

          <b>↗</b>
        </div>
      </Link>
    </article>
  );
}

export function CTA() {
  return (
    <section className="cta">
      <small>YOUR NEXT CHAPTER STARTS HERE</small>

      <h2>
        Make room<br />
        <i>for extraordinary.</i>
      </h2>

      <p>
        Plan a demonstration stay journey and imagine your time here.
      </p>

      <Link to="/booking" className="btn gold">
        Begin your escape →
      </Link>
    </section>
  );
}

export function GalleryStrip() {
  return (
    <div className="gallery-strip">
      {[photos.lake, photos.room, photos.water, photos.family].map(
        (x, i) => (
          <img
            key={x}
            src={x}
            alt={'Illustrative resort inspiration ' + i}
            loading="lazy"
          />
        )
      )}
    </div>
  );
}
