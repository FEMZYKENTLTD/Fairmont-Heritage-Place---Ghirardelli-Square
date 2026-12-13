import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MapPin,
  Phone,
  Clock3,
  Waves,
  Utensils,
  Armchair,
  ChevronDown,
  MoveUpRight,
} from "lucide-react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { business as b, residences } from "./data";
import { Image } from "./Media";
import Gallery from "./Gallery";
import "./styles.css";
const official = b.official;
function Out({
  children,
  href = official,
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={16} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Fairmont Heritage Place home">
      <span className="brand-script">Fairmont</span>
      <span className="brand-small">HERITAGE PLACE</span>
      <span className="brand-place">GHIRARDELLI SQUARE</span>
    </Link>
  );
}
function App() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        document.querySelector<HTMLButtonElement>(".menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    const name =
      location.pathname === "/"
        ? "A San Francisco state of mind"
        : location.pathname.slice(1);
    document.title = `${name.charAt(0).toUpperCase() + name.slice(1)} | Fairmont Heritage Place · Proposal`;
    document.getElementById("main")?.focus();
  }, [location]);
  return (
    <MotionConfig reducedMotion="user">
      <a
        className="skip"
        href={window.location.hash || "#/"}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="proposal">
        AN INDEPENDENT DESIGN PROPOSAL <span>BY KERIFEM DIGITAL VENTURES</span>
      </div>
      <header>
        <Brand />
        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={open ? "open" : ""}
        >
          {[
            ["/", "Overview"],
            ["/residences", "The residences"],
            ["/experience", "The destination"],
            ["/gallery", "Gallery"],
            ["/visit", "Plan your stay"],
          ].map(([url, label]) => (
            <NavLink end key={url} to={url}>
              {label}
            </NavLink>
          ))}
        </nav>
        <Out className="button header-cta">Reserve your stay</Out>
        <button
          className="menu-button"
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/residences" element={<Residences />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="/sources" element={<Sources />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route
            path="*"
            element={
              <section className="page-intro">
                <h1>A little off the map.</h1>
                <Link className="button" to="/">
                  Return home <ArrowRight />
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
function Home() {
  const reducedMotion = useReducedMotion();
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Image id="exterior" priority />
          <span className="hero-photo-caption">
            THE MUSTARD BUILDING · GHIRARDELLI SQUARE
          </span>
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <span className="hero-edition" aria-hidden="true">
          A WATERFRONT ORIGINAL
        </span>
        <motion.div
          className="hero-content"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.8 }}
        >
          <div className="eyebrow light">
            <span /> SAN FRANCISCO, CALIFORNIA
          </div>
          <h1>
            A San Francisco
            <br />
            state of <em>mind.</em>
          </h1>
          <p>
            Historic soul. Room to unwind.
            <br />
            Your own place on the waterfront.
          </p>
          <Link to="/residences" className="button cream">
            Discover the residences <ArrowUpRight size={17} />
          </Link>
        </motion.div>
        <div className="hero-bottom">
          <span>FAIRMONT HERITAGE PLACE · GHIRARDELLI SQUARE</span>
          <button
            onClick={() =>
              document.getElementById("welcome")?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            A little further, a little slower <ChevronDown size={16} />
          </button>
          <span>37.8056° N &nbsp; 122.4227° W</span>
        </div>
      </section>
      <div className="location-strip">
        <span>
          <MapPin size={16} /> An iconic San Francisco address
        </span>
        <span>All-suite residences</span>
        <span>Short stays. Longer memories.</span>
        <Out>Explore the official hotel</Out>
      </div>
      <section id="welcome" className="welcome section">
        <div>
          <p className="eyebrow">NOT JUST A STAY. A SENSE OF BELONGING.</p>
          <h2>
            Make yourself
            <br />
            <em>at home.</em>
            <span className="star-mark">✳</span>
          </h2>
        </div>
        <div className="welcome-copy">
          <p>
            A storied chocolate factory. A remarkable waterfront setting. A
            place to call your own.
          </p>
          <p>
            At Fairmont Heritage Place, Ghirardelli Square, the character of
            historic San Francisco meets the ease of residence living. Settle
            into an all-suite retreat with a gourmet kitchen and room to simply
            be.
          </p>
          <Link className="text-link" to="/experience">
            Get to know the neighborhood <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="residence-preview section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR CITY. YOUR SPACE.</p>
            <h2>
              A little more <em>room.</em>
            </h2>
          </div>
          <Link to="/residences" className="text-link">
            Explore all residences <ArrowUpRight size={18} />
          </Link>
        </div>
        <p className="small preview-photo-note">
          A selection of residence types. Property photographs are
          representative; layouts and views vary.
        </p>
        <div className="cards">
          {residences.slice(0, 3).map((r, i) => (
            <Link
              className="residence-card"
              key={r.code}
              to={`/residences?type=${encodeURIComponent(r.type)}`}
            >
              <div className="card-image">
                <Image id={r.id} />
                <span className="image-number">0{i + 1}</span>
                <span className="circle-arrow">
                  <MoveUpRight size={21} />
                </span>
              </div>
              <p className="eyebrow">{r.type} · PRIVATE RESIDENCE</p>
              <h3>{r.name}</h3>
              <p>{r.detail}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="editorial">
        <div className="editorial-photo">
          <Image id="terrace" />
        </div>
        <div className="editorial-copy">
          <p className="eyebrow">ROOTED IN THE EXTRAORDINARY</p>
          <h2>
            San Francisco.
            <br />
            From a different
            <br />
            <em>perspective.</em>
          </h2>
          <p>
            From the former Ghirardelli Chocolate factory to your waterfront
            retreat. Discover the neighborhood around Fisherman’s Wharf, or let
            the bay set the pace.
          </p>
          <Link to="/experience" className="text-link">
            Discover your surroundings <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="stay-banner section">
        <p className="eyebrow">SOME PLACES STAY WITH YOU</p>
        <h2>
          Find your place <em>by the bay.</em>
        </h2>
        <Out className="button">Plan a stay on the official website</Out>
        <p className="small">
          Real availability and reservations are handled directly by Fairmont.
        </p>
      </section>
    </>
  );
}
function Intro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{copy}</p>
    </section>
  );
}
function Residences() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("type");
  const filter = ["One bedroom", "Two bedrooms", "Three bedrooms"].includes(
    requested ?? "",
  )
    ? requested!
    : "All residences";
  const setFilter = (value: string) =>
    setParams(value === "All residences" ? {} : { type: value }, {
      preventScrollReset: true,
    });
  return (
    <>
      <Intro
        eyebrow="A PLACE OF YOUR OWN"
        title="Room for your kind of stay."
        copy="Private kitchens. Separate living spaces. Historic character. Discover a residence that lets you feel at home in San Francisco."
      />
      <section className="section listing">
        <div className="filter-row" aria-label="Filter residences">
          {[
            "All residences",
            "One bedroom",
            "Two bedrooms",
            "Three bedrooms",
          ].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {filter} selected
        </p>
        <div className="residence-grid">
          {residences
            .filter((r) => filter === "All residences" || r.type === filter)
            .map((r) => (
              <article className="residence-card" key={r.code}>
                <div className="card-image">
                  <Image id={r.id} />
                </div>
                <p className="small representative-caption">
                  Representative property photograph · Layouts vary
                </p>
                <p className="eyebrow">{r.detail}</p>
                <h2>{r.name}</h2>
                <p>{r.copy}</p>
                <Out
                  className="text-link"
                  href={`${official.replace(".html", "")}/rooms/${r.code}.room.html`}
                >
                  Explore on Fairmont
                </Out>
              </article>
            ))}
        </div>
        <aside className="note">
          <h3>Make it your own</h3>
          <p>
            Room availability, exact layouts, rates and policies are confirmed
            by Fairmont. Mobility- and hearing-accessible bay-view residences
            are listed on the official website; contact the hotel to discuss
            your requirements.
          </p>
          <a className="text-link" href="tel:+14152689900">
            Speak with the hotel <Phone size={16} />
          </a>
        </aside>
      </section>
    </>
  );
}
function Experience() {
  return (
    <>
      <Intro
        eyebrow="THE DESTINATION"
        title="A city worth slowing down for."
        copy="Stay in historic Ghirardelli Square, on San Francisco’s waterfront and near Fisherman’s Wharf."
      />
      <section className="editorial">
        <div className="editorial-photo">
          <Image id="exterior" />
        </div>
        <div className="editorial-copy">
          <p className="eyebrow">FROM CHOCOLATE FACTORY TO CITY RETREAT</p>
          <h2>
            History, with
            <br />
            <em>a new view.</em>
          </h2>
          <p>
            The hotel occupies the former Ghirardelli Chocolate factory. Today,
            its all-suite residences bring home-like comfort to this distinctive
            San Francisco setting.
          </p>
          <Out className="text-link" href={b.maps}>
            Explore the neighborhood on Maps
          </Out>
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>
            A stay at <em>your pace.</em>
          </h2>
        </div>
        <div className="feature-grid">
          {[
            [
              Waves,
              "The waterfront",
              "Enjoy the hotel’s San Francisco Bay setting, with bay-view residence options.",
            ],
            [
              Utensils,
              "At your own table",
              "Full gourmet kitchens and dining areas give you space to enjoy residence living.",
            ],
            [
              Armchair,
              "Time to unwind",
              "Separate living areas make room for slow mornings and relaxed evenings.",
            ],
          ].map(([Icon, title, copy]) => {
            const C = Icon as typeof Waves;
            return (
              <article key={String(title)}>
                <C size={29} strokeWidth={1} />
                <h3>{String(title)}</h3>
                <p>{String(copy)}</p>
              </article>
            );
          })}
        </div>
        <p className="small">
          Nearby destinations mentioned by the hotel include Fisherman’s Wharf
          and Alcatraz. Attraction tickets and transport are not included or
          arranged on this website.
        </p>
      </section>
    </>
  );
}
function Visit() {
  return (
    <>
      <Intro
        eyebrow="PLAN YOUR STAY"
        title="See you by the bay."
        copy="Find your way here, get in touch, and continue to Fairmont for current availability and reservations."
      />
      <section className="section visit-grid">
        <div className="visit-card">
          <MapPin />
          <h2>Your San Francisco address.</h2>
          <p>{b.address}</p>
          <Out className="button" href={b.directions}>
            Get directions on Google Maps
          </Out>
          <div className="map-illustration" aria-hidden="true">
            <span>SAN FRANCISCO BAY</span>
            <i />
            <strong>GHIRARDELLI SQUARE</strong>
            <small>NORTH POINT STREET</small>
          </div>
          <p className="small">
            Schematic location illustration, not a navigational map.
          </p>
        </div>
        <div>
          <div className="contact-item">
            <Phone />
            <div>
              <h3>Speak with the hotel</h3>
              <a href="tel:+14152689900">{b.phone}</a>
            </div>
          </div>
          <div className="contact-item">
            <Clock3 />
            <div>
              <h3>Arrive. Settle in.</h3>
              <p>
                Check-in: 4:00 PM
                <br />
                Check-out: 11:00 AM
              </p>
              <p className="small">
                Local San Francisco time. General operating hours were not
                published in the accessible listing.
              </p>
            </div>
          </div>
          <div className="note">
            <h3>Your stay begins with Fairmont.</h3>
            <p>
              For live rates, accessible accommodation, pet policies and
              specific requests, please contact the hotel directly.
            </p>
            <Out className="button">Visit the official hotel website</Out>
            <p className="small">
              You will leave this independent proposal. No booking or payment is
              collected here.
            </p>
          </div>
        </div>
      </section>
      <section className="section faq">
        <h2>
          A few useful <em>details.</em>
        </h2>
        {[
          [
            "Can I book on this website?",
            "No. This is an independent design proposal. All reservations and payments take place directly with the hotel through its official website.",
          ],
          [
            "Are accessible residences available?",
            "The official hotel website lists mobility- and hearing-accessible bay-view residences. Call the hotel to confirm availability and suitability for your requirements.",
          ],
          [
            "Are rates or availability shown here?",
            "No. Prices change by dates and availability. Please check current rates on the official Fairmont website.",
          ],
          [
            "What is included in a residence?",
            "The official site describes full gourmet kitchens, dining areas and separate living rooms. Amenities and layouts vary by residence; confirm the details before booking.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown size={18} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
function Sources() {
  return (
    <>
      <Intro
        eyebrow="TRANSPARENCY"
        title="Grounded in the real place."
        copy="Source notes and verification boundaries for this independent proposal. Reviewed 13 December 2026."
      />
      <section className="section prose">
        <h2>The supplied listing</h2>
        <Out className="text-link" href={b.maps}>
          Google Maps business listing
        </Out>
        <p>
          Verified name: Fairmont Heritage Place - Ghirardelli Square. Category:
          5-star hotel. Industry: hospitality. Address: {b.address}. Published
          telephone: {b.phone}. Check-in 4:00 PM; check-out 11:00 AM.
        </p>
        <p>
          The listing describes an upscale all-suite hotel with views of San
          Francisco Bay. Its accessible view includes photographs, kitchen
          facilities, Wi-Fi and fitness-center information. Ambiguous amenity
          icons are not treated as confirmed inclusions.
        </p>
        <h2>Associated official information</h2>
        <Out className="text-link">Official Fairmont property page</Out>
        <p>
          The listing links to Fairmont. Its property page verifies the former
          chocolate-factory setting, all-suite residences, kitchens, living and
          dining areas, short and long stays, residence types, and accessible
          accommodation. Residence cards link to the corresponding official room
          pages.
        </p>
        <h2>What is not claimed</h2>
        <p>
          General operating hours, a public email address, fixed prices, live
          availability, guaranteed views, and detailed policy terms were not
          verified here. Contact the hotel for confirmation. No testimonials,
          ratings, awards, staff profiles or promotional offers have been
          reproduced.
        </p>
        <h2>Photography and affiliation</h2>
        <p>
          Photographs come from the associated Fairmont property pages and are
          served locally for reliable display in this proposal. No generated
          property images are used. Image licensing and brand permissions have
          not been established. This is a proposed digital solution by KERIFEM
          DIGITAL VENTURES, not an official hotel website, and no client
          approval is claimed.
        </p>
      </section>
    </>
  );
}
function Privacy() {
  return (
    <>
      <Intro
        eyebrow="PRIVACY & WEBSITE INFORMATION"
        title="Simple, by design."
        copy="This is a static website proposal, not a reservation service."
      />
      <section className="section prose">
        <h2>No forms. No accounts.</h2>
        <p>
          This website does not collect bookings, payments, contact submissions
          or account details. It does not use analytics, advertising cookies or
          local storage.
        </p>
        <h2>External services</h2>
        <p>
          Photographs are served locally; there are no external image-host
          requests. External links to Fairmont and Google Maps are governed by
          those services’ own privacy policies. The deployment host may retain
          technical request logs.
        </p>
        <h2>Independent proposal</h2>
        <p>
          Created by KERIFEM DIGITAL VENTURES for demonstration. Fairmont names
          and photographs belong to their respective owners. No endorsement or
          approval is implied. Verify all travel arrangements directly with the
          hotel.
        </p>
        <Link className="text-link" to="/sources">
          Read the source notes <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div>
          <Brand />
          <p>
            A storied address.
            <br />A place of your own.
          </p>
        </div>
        <div>
          <h2>EXPLORE</h2>
          <Link to="/residences">The residences</Link>
          <Link to="/experience">The destination</Link>
          <Link to="/gallery">Photo gallery</Link>
          <Link to="/visit">Plan your stay</Link>
        </div>
        <div>
          <h2>FIND US</h2>
          <p>
            900 North Point St # D100
            <br />
            San Francisco, CA 94109
          </p>
          <a href="tel:+14152689900">+1 415 268 9900</a>
          <Out href={b.directions}>Get directions</Out>
        </div>
        <div className="footer-invitation">
          <p>
            Let the city
            <br />
            <em>stay with you.</em>
          </p>
          <Out className="text-link">Visit Fairmont</Out>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          Independent proposal by KERIFEM DIGITAL VENTURES. Not affiliated with
          or approved by Fairmont.
        </p>
        <div>
          <Link to="/sources">Sources & credits</Link>
          <Link to="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
