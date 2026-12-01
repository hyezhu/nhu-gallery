import { useCallback, useEffect, useRef, useState } from "react";
import {
  paintings, acts, score, story, N, STORY_N, ROMAN, countWord, storyWord, metaLine, pad,
  STATUS, priceLabel, inches, cmDims, contact, buying, cv
} from "./data.js";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Emblem: a closed eye under three rays, in a ring ---------- */
function Emblem({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="60" r="56" />
        <circle cx="60" cy="60" r="50" />
        {Array.from({ length: 13 }, (_, i) => {
          const a = (-180 + i * 15) * (Math.PI / 180);
          return <path key={i} d={`M${60 + Math.cos(a) * 22} ${66 + Math.sin(a) * 22}L${60 + Math.cos(a) * 50} ${60 + Math.sin(a) * 50}`} />;
        })}
        <path d="M24 70c12-13 24-19 36-19s24 6 36 19c-12 11-24 16-36 16s-24-5-36-16z" fill="var(--night)" />
        <path d="M34 70c9 6 17 9 26 9s17-3 26-9" />
        <path d="M42 77l-3 6M51 80l-1.500 7M60 81v7M69 80l1.500 7M78 77l3 6" />
      </g>
    </svg>
  );
}

/* ---------- Loader, then the threshold ---------- */
function Intro({ onEnter }) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("loading"); // loading | gate | leaving

  useEffect(() => {
    // Only the first things on screen are worth waiting for; the rest of
    // the paintings load as the story reaches them.
    const first = [paintings[0].src, paintings[1].src, HERO_IMAGE];
    let done = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(1);
      setTimeout(() => setStage("gate"), 700);
    };
    first.forEach((src) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        done += 1;
        setProgress(done / first.length);
        if (done === first.length) finish();
      };
      img.src = src;
    });
    const cap = setTimeout(finish, 5000);
    return () => clearTimeout(cap);
  }, []);

  function enter(withSound, target) {
    setStage("leaving");
    setTimeout(() => onEnter(withSound, target), target ? 0 : 900);
  }

  return (
    <div className={"intro is-" + stage} role="dialog" aria-label="Enter the gallery">
      <div className="intro-mark">Nhu</div>
      {stage === "loading" ? (
        <>
          <Emblem className="intro-emblem" />
          <div className="intro-bar"><span style={{ transform: `scaleX(${progress})` }} /></div>
        </>
      ) : (
        <div className="gate">
          <div className="gate-line">{story.gate[0]}</div>
          <div className="gate-row">
            <button className="btn" onClick={() => enter(true)} autoFocus>With sound</button>
            <Emblem className="gate-emblem" />
            <button className="btn" onClick={() => enter(false)}>In silence</button>
          </div>
          <div className="gate-line">{story.gate[1]}</div>
          <button className="gate-skip label" onClick={() => enter(false, "collection")}>
            Skip the story — view the collection &rarr;
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Nav ---------- */
const LINKS = [
  ["#story", "Story"],
  ["#collection", "Collection"],
  ["#collecting", "Buying"],
  ["#artist", "Artist"],
  ["#inquire", "Inquire"]
];

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="nav">
        <nav className="nav-side left">
          {LINKS.slice(0, 3).map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a href="#top" className="wordmark" aria-label="Nhu — back to top">
          Nhu<span>Paintings</span>
        </a>
        <nav className="nav-side right">
          {LINKS.slice(3).map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <button className="nav-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div className={"menu" + (open ? " open" : "")} onClick={() => setOpen(false)}>
        {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </div>
    </>
  );
}

/* ---------- Hero ---------- */
const HERO_IMAGE = "/images/painting-14.jpg";

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="label hero-eyebrow">A story in {storyWord} paintings</div>
      <h1 className="hero-title">
        <span className="row" data-p>{story.title[0]}</span>
        <span className="hero-arch" data-p>
          <img src={HERO_IMAGE} alt="Flower Crown — a woman in a crown of blossoms, looking up" />
        </span>
        <span className="row low" data-p>{story.title[1]}</span>
      </h1>
      <p className="hero-text">
        {story.lede}
      </p>
      <div className="hero-actions">
        <a href="#story" className="btn">Begin the story</a>
        <a href="#collection" className="btn ghost">View the collection</a>
      </div>
    </section>
  );
}

/* ---------- Story ---------- */
function ActCard({ act }) {
  return (
    <section className="act reveal" id={"act-" + act.id} data-act={act.id}>
      <div className="label">Act {act.numeral}</div>
      <h2 className="act-title">
        <span className="row" data-p>{act.title[0]}</span>
        <span className="row low" data-p>{act.title[1]}</span>
      </h2>
      <p className="act-line">{act.line}</p>
    </section>
  );
}

function Availability({ p }) {
  return (
    <span className={"avail is-" + p.status}>
      <i aria-hidden="true" />{STATUS[p.status]}{p.status !== "sold" && <> &middot; {priceLabel(p)}</>}
    </span>
  );
}

function Scene({ p, onOpen, onInquire }) {
  const landscape = p.w > p.h;
  return (
    <section
      className={"scene reveal" + (p.n % 2 === 0 ? " flip" : "") + (landscape ? " landscape" : "")}
      data-night={p.n}
      data-act={p.act}
      style={{ "--glow": p.glow }}
    >
      <div className="scene-numeral" aria-hidden="true" data-p>{ROMAN[p.n - 1]}</div>
      <button className="scene-art" onClick={() => onOpen(p.n - 1)} aria-label={`View ${p.title} larger`}>
        <span className="scene-art-inner" data-p>
          <img src={p.src} alt={`${p.title} — ${metaLine(p)}`} width={p.w} height={p.h} loading="lazy" decoding="async" />
        </span>
      </button>
      <div className="scene-text">
        <div className="label">Chapter {ROMAN[p.n - 1]}</div>
        <h3 className="scene-title">{p.title}</h3>
        <p className="scene-verse">{p.verse}</p>
        <div className="scene-meta">
          {metaLine(p)} <span className="inches">({inches(p)})</span>
          <Availability p={p} />
        </div>
        <div className="scene-actions">
          <button className="btn" onClick={() => onOpen(p.n - 1)}>View the painting</button>
          {p.status !== "sold" && (
            <button className="btn ghost" onClick={() => onInquire(p)}>Enquire</button>
          )}
        </div>
      </div>
    </section>
  );
}

function Story({ onOpen, onInquire }) {
  return (
    <div id="story">
      {acts.map((act) => (
        <div key={act.id}>
          <ActCard act={act} />
          {paintings.filter((p) => p.act === act.id).map((p) => <Scene key={p.n} p={p} onOpen={onOpen} onInquire={onInquire} />)}
        </div>
      ))}
      <section className="act epilogue reveal" data-act="bloom">
        <div className="label">Epilogue</div>
        <h2 className="act-title">
          <span className="row" data-p>{story.ending[0]}</span>
          <span className="row low" data-p>{story.ending[1]}</span>
        </h2>
      </section>
    </div>
  );
}

/* ---------- Collection slider ---------- */
function Collection({ onOpen, onInquire }) {
  const track = useRef(null);
  const slide = (dir) => {
    const el = track.current;
    const card = el.querySelector(".card");
    el.scrollBy({ left: dir * (card.offsetWidth + 28) * 2, behavior: reducedMotion() ? "auto" : "smooth" });
  };
  return (
    <section className="collection reveal" id="collection">
      <div className="section-head">
        <div>
          <div className="label">The collection</div>
          <h2 className="section-title">{countWord} originals</h2>
        </div>
        <div className="slider-nav">
          <button className="btn square" aria-label="Previous paintings" onClick={() => slide(-1)}>
            <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button className="btn square" aria-label="Next paintings" onClick={() => slide(1)}>
            <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <div className="track" ref={track}>
        {paintings.map((p, i) => (
          <div className="card" key={p.n}>
            <button className="card-open" onClick={() => onOpen(i)} aria-label={`View ${p.title}`}>
              <span className="card-art"><img src={p.src} alt="" loading="lazy" decoding="async" /></span>
              <span className="label">{pad(p.n)} / {N}</span>
              <span className="card-title">{p.title}</span>
              <span className="card-meta">{p.size} &middot; {inches(p)}</span>
            </button>
            <div className="card-foot">
              <Availability p={p} />
              {p.status !== "sold" && (
                <button className="card-enquire label" onClick={() => onInquire(p)}>Enquire</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Lightbox ---------- */
// Paints the painting at true scale above a 2 m sofa, so buyers can judge
// its size on a wall. The scene is 300 cm wide.
const ROOM_CM = 300;
const SOFA_CM = 200;

function WallView({ p }) {
  const [a, b] = cmDims(p);
  const wide = p.w >= p.h;
  const wCm = wide ? Math.max(a, b) : Math.min(a, b);
  const hCm = wide ? Math.min(a, b) : Math.max(a, b);
  const pct = (cm) => (cm / ROOM_CM) * 100 + "%";
  return (
    <div className="wall" role="img" aria-label={`${p.title} shown to scale above a two-metre sofa`}>
      <img className="wall-art" src={p.src} alt="" style={{ width: pct(wCm), aspectRatio: `${wCm} / ${hCm}` }} />
      <svg className="wall-sofa" viewBox="0 0 200 62" style={{ width: pct(SOFA_CM) }} aria-hidden="true">
        <rect x="8" y="6" width="184" height="30" rx="10" />
        <rect x="0" y="22" width="22" height="32" rx="8" />
        <rect x="178" y="22" width="22" height="32" rx="8" />
        <rect x="14" y="30" width="172" height="22" rx="6" />
        <rect x="18" y="52" width="5" height="10" /><rect x="177" y="52" width="5" height="10" />
      </svg>
      <span className="wall-note label">Approximate scale &middot; sofa 2 m wide</span>
    </div>
  );
}

function Lightbox({ idx, onNavigate, onClose, onInquire }) {
  const p = paintings[idx];
  const [view, setView] = useState("art"); // art | wall
  const [zoom, setZoom] = useState(null); // {x, y} in % when zoomed in

  useEffect(() => { setZoom(null); }, [idx]);

  function toggleZoom(e) {
    if (zoom) return setZoom(null);
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  }
  function pan(e) {
    if (!zoom) return;
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  }
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((idx + 1) % N);
      if (e.key === "ArrowLeft") onNavigate((idx - 1 + N) % N);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [idx, onClose, onNavigate]);

  return (
    <div className="lightbox" role="dialog" aria-label={p.title} onClick={onClose}>
      <button className="btn lightbox-close" onClick={onClose}>Close</button>
      <button className="btn square lightbox-prev" aria-label="Previous painting"
        onClick={(e) => { e.stopPropagation(); onNavigate((idx - 1 + N) % N); }}>
        <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button className="btn square lightbox-next" aria-label="Next painting"
        onClick={(e) => { e.stopPropagation(); onNavigate((idx + 1) % N); }}>
        <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <figure className="lightbox-fig" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-tabs" role="tablist">
          <button role="tab" aria-selected={view === "art"} className={view === "art" ? "on" : ""}
            onClick={() => setView("art")}>The painting</button>
          <button role="tab" aria-selected={view === "wall"} className={view === "wall" ? "on" : ""}
            onClick={() => { setView("wall"); setZoom(null); }}>On a wall</button>
        </div>
        {view === "art" ? (
          <div className={"lightbox-stage" + (zoom ? " zoomed" : "")} onClick={toggleZoom} onMouseMove={pan}
            title={zoom ? "Click to zoom out" : "Click to see the detail"}>
            <img key={p.src} src={p.src} alt={p.title}
              style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
          </div>
        ) : (
          <WallView p={p} />
        )}
        <figcaption>
          <div className="label">{p.act ? `Chapter ${ROMAN[idx]}` : "From the studio · Sold"}</div>
          <div className="lightbox-title">{p.title}</div>
          <div className="scene-meta">
            {metaLine(p)} <span className="inches">({inches(p)})</span>
            <Availability p={p} />
          </div>
          {p.status !== "sold" && (
            <button className="btn" onClick={() => onInquire(p)}>Enquire about this piece</button>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

/* ---------- Collecting ---------- */
function Collecting() {
  return (
    <section className="collecting reveal" id="collecting">
      <div className="label">Collecting</div>
      <h2 className="section-title">Buying a painting</h2>
      <dl className="buying">
        {buying.map(([k, v]) => (
          <div key={k}><dt className="label">{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Artist ---------- */
function Artist() {
  return (
    <section className="artist reveal" id="artist">
      <div className="artist-portrait" data-p>
        <img src="/images/artist-portrait.jpg" alt="Portrait of the artist, Nhu" loading="lazy" />
      </div>
      <div className="artist-text">
        <div className="label">The artist</div>
        <h2 className="section-title">Emotions, told in color</h2>
        <p>
          I paint in acrylic on canvas. Each piece begins as an abstract emotion — something felt before
          it can be named — and color is the language I choose to tell it in.
        </p>
        <p>I'm an artist from Vietnam, living and painting in Serbia for the past twelve years.</p>
        <p>
          The same few things keep returning to my canvases: eyes that are covered, crowned or multiplied,
          flowers that grow where they shouldn't, and gold — never as decoration, always as something carried.
        </p>
        <dl className="cv">
          {cv.facts.map(([k, v]) => <div key={k}><dt className="label">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        {cv.exhibitions.length > 0 && (
          <div className="cv-shows">
            <div className="label">Selected exhibitions</div>
            <ul>{cv.exhibitions.map((e) => <li key={e.year + e.title}><span>{e.year}</span> {e.title}, {e.place}</li>)}</ul>
          </div>
        )}
        <div className="artist-links">
          <a className="btn" href={`mailto:${contact.email}`}>{contact.email}</a>
          <a className="btn ghost" href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram {contact.handle}</a>
        </div>
        <dl className="stats">
          <div><dt>{N}</dt><dd className="label">Works on display</dd></div>
          <div><dt>12</dt><dd className="label">Years in Serbia</dd></div>
          <div><dt>Acrylic</dt><dd className="label">On canvas</dd></div>
        </dl>
      </div>
    </section>
  );
}

/* ---------- Inquire ---------- */
const encodeForm = (data) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");

function Inquire({ message, setMessage }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  // Netlify Forms only processes a plain POST to "/" carrying the same
  // form-name it saw at build time (the hidden twin in index.html).
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm(data)
      });
      if (!res.ok) throw new Error("Form submission failed");
      form.reset();
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="inquire reveal" id="inquire">
      <div className="label">Inquiries</div>
      <h2 className="act-title">
        <span className="row" data-p>Carry one</span>
        <span className="row low" data-p>home.</span>
      </h2>
      {status === "sent" ? (
        <p className="inquire-text">Thank you. Your note is on its way — I'll get back to you as soon as possible.</p>
      ) : (
        <>
          <p className="inquire-text">
            For availability, pricing, or a commission of your own, leave a note — or write to me directly
            at <a href={`mailto:${contact.email}`}>{contact.email}</a>. I reply within a couple of days.
          </p>
          <form className="form" name="contact" method="POST" data-netlify="true"
            data-netlify-honeypot="bot-field" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="contact" />
            <p hidden><label>Don't fill this out if you're human: <input name="bot-field" /></label></p>
            <label><span className="label">Your name</span><input type="text" name="name" required /></label>
            <label><span className="label">Email address</span><input type="email" name="email" required /></label>
            <label>
              <span className="label">Which painting, or what you have in mind</span>
              <textarea name="message" rows="3" value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>
            {status === "error" && (
              <p className="form-error">Something went wrong sending that — please try again.</p>
            )}
            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send inquiry"}
            </button>
          </form>
        </>
      )}
      <Newsletter />
    </section>
  );
}

function Newsletter() {
  const [status, setStatus] = useState("idle");
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm(Object.fromEntries(new FormData(form)))
      });
      if (!res.ok) throw new Error("Newsletter signup failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="newsletter">
      <div className="label">New work</div>
      <p>Be the first to see new paintings before they're shown anywhere else.</p>
      {status === "sent" ? (
        <p className="newsletter-done">You're on the list. Thank you.</p>
      ) : (
        <form name="newsletter" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="newsletter" />
          <p hidden><label>Don't fill this out: <input name="bot-field" /></label></p>
          <label className="sr-only" htmlFor="nl-email">Email address</label>
          <input id="nl-email" type="email" name="email" placeholder="Your email" required />
          <button className="btn" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "…" : "Notify me"}
          </button>
          {status === "error" && <p className="form-error">That didn't go through — please try again.</p>}
        </form>
      )}
    </div>
  );
}

/* ---------- Scroll-linked motion ---------- */
// Each [data-p] element gets --p: how far its center sits from the middle
// of the viewport, in viewport-heights (-1 above … 0 centered … 1 below).
// CSS turns that into parallax, so the motion is tied to the scroll itself.
function useScrollMotion(setNight, setAct) {
  useEffect(() => {
    const still = reducedMotion();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.18 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const nightIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setNight(Number(e.target.dataset.night));
      }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-night]").forEach((el) => nightIo.observe(el));

    const actIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setAct(e.target.dataset.act); }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-act]").forEach((el) => actIo.observe(el));

    const story = document.getElementById("story");
    const storyIo = new IntersectionObserver(
      ([e]) => { if (!e.isIntersecting) setNight(0); },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    storyIo.observe(story);

    let raf = null;
    const els = Array.from(document.querySelectorAll("[data-p]"));
    const update = () => {
      raf = null;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        el.style.setProperty("--p", (((r.top + r.height / 2) - vh / 2) / vh).toFixed(4));
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    if (!still) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    return () => {
      io.disconnect(); nightIo.disconnect(); actIo.disconnect(); storyIo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [setNight, setAct]);
}

/* ---------- Score ---------- */
// One audio element for the whole visit: browsers (iOS especially) only let
// an element play once a tap has started it, so the piece for a new act is
// swapped into the same element rather than started on a fresh one.
const VOLUME = 0.55;

function useScore(on, act) {
  const audio = useRef(null);
  const fade = useRef(null);

  useEffect(() => {
    const ramp = (to, done) => {
      clearInterval(fade.current);
      const el = audio.current;
      fade.current = setInterval(() => {
        const next = el.volume + Math.sign(to - el.volume) * 0.04;
        if (Math.abs(to - next) < 0.04) {
          el.volume = to;
          clearInterval(fade.current);
          if (done) done();
        } else {
          el.volume = Math.min(1, Math.max(0, next));
        }
      }, 50);
    };

    if (!on) {
      if (audio.current) ramp(0, () => audio.current.pause());
      return;
    }
    if (!audio.current) {
      audio.current = new Audio();
      audio.current.loop = true;
      audio.current.preload = "auto";
      audio.current.volume = 0;
    }
    const el = audio.current;
    const src = score[act].src;
    const start = () => {
      if (!el.src.endsWith(src)) el.src = src;
      el.play().then(() => ramp(VOLUME)).catch(() => {});
    };
    if (el.src && !el.src.endsWith(src) && !el.paused) ramp(0, start);
    else start();
  }, [on, act]);

  // Don't keep playing in a tab nobody is looking at
  useEffect(() => {
    const onVis = () => {
      const el = audio.current;
      if (!el || !on) return;
      if (document.hidden) el.pause();
      else el.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [on]);

  useEffect(() => () => { clearInterval(fade.current); if (audio.current) audio.current.pause(); }, []);
}

export default function App() {
  const [entered, setEntered] = useState(() => {
    // A link straight to a section (e.g. /#collection) skips the gate
    if (typeof location !== "undefined" && location.hash.length > 1) return true;
    try { return sessionStorage.getItem("entered") === "1"; } catch { return false; }
  });
  const [open, setOpen] = useState(null); // index of the painting in the lightbox
  const [night, setNight] = useState(0); // which night is mid-screen (0 = outside the story)
  const [message, setMessage] = useState("");
  const [act, setAct] = useState(acts[0].id); // which act's music should be playing
  const [sound, setSound] = useState(false);

  useScrollMotion(setNight, setAct);
  useScore(sound, act);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", !entered || open !== null);
  }, [entered, open]);

  const enter = useCallback((withSound, target) => {
    try { sessionStorage.setItem("entered", "1"); } catch { /* private mode */ }
    setEntered(true);
    // This click is the tap browsers need before audio may start
    setSound(withSound);
    if (target) requestAnimationFrame(() => document.getElementById(target).scrollIntoView());
  }, []);
  const close = useCallback(() => setOpen(null), []);

  function inquire(p) {
    setMessage(`I'm interested in “${p.title}” (${p.size}). Could you tell me the price and availability?`);
    setOpen(null);
    requestAnimationFrame(() => document.getElementById("inquire").scrollIntoView());
  }

  return (
    <>
      <div className="grain" aria-hidden="true" />
      {!entered && <Intro onEnter={enter} />}
      <Nav />
      <div className={"hud" + (night ? " show" : "")} aria-hidden="true">
        <span className="label">Chapter</span>
        <span className="hud-num">{pad(night || 1)}</span>
        <span className="hud-bar"><span style={{ transform: `scaleY(${(night || 0) / STORY_N})` }} /></span>
        <span className="label">{STORY_N}</span>
      </div>
      <button className={"sound" + (sound ? " on" : "")} onClick={() => setSound(!sound)}
        aria-pressed={sound} title={score[act].piece}>
        <span className="sound-bars" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="label">Sound {sound ? "on" : "off"}</span>
      </button>
      <main>
        <Hero />
        <Story onOpen={setOpen} onInquire={inquire} />
        <Collection onOpen={setOpen} onInquire={inquire} />
        <Collecting />
        <Artist />
        <Inquire message={message} setMessage={setMessage} />
      </main>
      <footer className="footer">
        <span className="label">&copy; 2026 Nhu</span>
        <a className="label" href="https://www.instagram.com/hyezhu" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a className="label" href={`mailto:${contact.email}`}>{contact.email}</a>
        <span className="label">{contact.city}</span>
        <span className="footer-music">
          Music: Debussy, Reflets dans l'eau and La Cathédrale engloutie (Marcelle Meyer, 1957 &amp; 1956);
          Chopin, Prelude Op. 28 No. 24 (Musopen, CC0); Debussy, Clair de lune (Laurens Goedhart).
          Public-domain recordings via Wikimedia Commons.
        </span>
      </footer>
      {open !== null && <Lightbox idx={open} onNavigate={setOpen} onClose={close} onInquire={inquire} />}
    </>
  );
}
