import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  paintings, groups, inGroup, bio, playlist, site, N, countWord, metaLine, pad,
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
    // the paintings load as you scroll to them.
    const first = [paintings[0].src, paintings[1].src, site.heroImage];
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
    if (withSound) unlockAudio();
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
          <div className="gate-line">{site.gate[0]}</div>
          <div className="gate-row">
            <button className="btn" onClick={() => enter(true)} autoFocus>With sound</button>
            <Emblem className="gate-emblem" />
            <button className="btn" onClick={() => enter(false)}>In silence</button>
          </div>
          <div className="gate-line">{site.gate[1]}</div>
          <button className="gate-skip label" onClick={() => enter(false, "collection")}>
            Go straight to the collection &rarr;
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Nav ---------- */
const LINKS = [
  ["#works", "Works"],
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
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="label hero-eyebrow">{countWord} original paintings</div>
      <h1 className="hero-title">
        <span className="row" data-p>{site.title[0]}</span>
        <span className="hero-arch" data-p>
          <img src={site.heroImage} alt={site.heroAlt} />
        </span>
        <span className="row low" data-p>{site.title[1]}</span>
      </h1>
      <p className="hero-text">{site.lede}</p>
      <div className="hero-actions">
        <a href="#works" className="btn">View the works</a>
        <a href="#collection" className="btn ghost">Browse all at a glance</a>
      </div>
    </section>
  );
}

/* ---------- Works: one painting per screen, each with its curatorial note ---------- */
function Availability({ p }) {
  return (
    <span className={"avail is-" + p.status}>
      <i aria-hidden="true" />{STATUS[p.status]}{p.status !== "sold" && <> &middot; {priceLabel(p)}</>}
    </span>
  );
}

// Nhu's own spoken curation. One shared player for the whole page: starting
// one recording stops any other, and the music plays softly underneath her voice.
const VoiceContext = createContext({ playing: null, toggle: () => {} });

function useVoice() {
  const el = useRef(null);
  const [playing, setPlaying] = useState(null); // src of the recording playing
  const toggle = useCallback((src) => {
    if (!el.current) {
      el.current = new Audio();
      el.current.preload = "none";
      el.current.addEventListener("ended", () => setPlaying(null));
    }
    const a = el.current;
    if (!a.paused && a.src.endsWith(src)) { a.pause(); setPlaying(null); return; }
    unlockAudio(); // so the music can play softly underneath
    if (!a.src.endsWith(src)) a.src = src;
    a.currentTime = 0;
    setPlaying(src);
    a.play().catch(() => setPlaying(null));
  }, []);
  const stop = useCallback(() => { if (el.current) el.current.pause(); setPlaying(null); }, []);
  // Stop talking when the tab is hidden
  useEffect(() => {
    const onVis = () => { if (document.hidden) stop(); };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [stop]);
  return { playing, toggle };
}

function VoiceButton({ p }) {
  const { playing, toggle } = useContext(VoiceContext);
  if (!p.voice) return null;
  const on = playing === p.voice;
  return (
    <button className={"voice-btn" + (on ? " on" : "")} aria-pressed={on}
      onClick={(e) => { e.stopPropagation(); toggle(p.voice); }}>
      <span className="voice-icon" aria-hidden="true">
        {on ? <span className="sound-bars"><i /><i /><i /><i /></span>
          : <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>}
      </span>
      <span className="voice-text">
        <span className="label">{on ? "Listening — tap to stop" : "Listen to Nhu"}</span>
        <span className="voice-sub">The artist on this painting · {p.voiceLength}</span>
      </span>
    </button>
  );
}

function Scene({ p, onOpen, onInquire }) {
  const landscape = p.w > p.h;
  return (
    <section
      className={"scene reveal" + (p.n % 2 === 0 ? " flip" : "") + (landscape ? " landscape" : "")}
      data-night={p.n}
      style={{ "--glow": p.glow }}
    >
      <div className="scene-numeral" aria-hidden="true" data-p>{pad(p.n)}</div>
      <button className="scene-art" onClick={() => onOpen(p.n - 1)} aria-label={`View ${p.title} larger`}>
        <span className="scene-art-inner" data-p>
          <img src={p.src} alt={`${p.title} — ${metaLine(p)}`} width={p.w} height={p.h} loading="lazy" decoding="async" />
        </span>
      </button>
      <div className="scene-text">
        <div className="label">No. {pad(p.n)}</div>
        <h3 className="scene-title">{p.title}</h3>
        <p className="scene-verse">{p.note}</p>
        <VoiceButton p={p} />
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

function GroupHead({ g }) {
  return (
    <section className="act sold-head reveal" id={"group-" + g.id}>
      <div className="label">{g.label}</div>
      <h2 className="act-title">
        <span className="row" data-p>{g.title[0]}</span>
        <span className="row low" data-p>{g.title[1]}</span>
      </h2>
      {g.line && <p className="act-line">{g.line}</p>}
    </section>
  );
}

function Works({ onOpen, onInquire }) {
  return (
    <div id="works">
      {groups.map((g) => {
        const works = inGroup(g.id);
        if (!works.length) return null;
        return (
          <div key={g.id}>
            <GroupHead g={g} />
            {works.map((p) => <Scene key={p.n} p={p} onOpen={onOpen} onInquire={onInquire} />)}
          </div>
        );
      })}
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
          <div className="label">No. {pad(p.n)}{p.status === "sold" ? " · Sold" : ""}</div>
          <div className="lightbox-title">{p.title}</div>
          <VoiceButton p={p} />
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
        <img src="/images/artist-portrait.jpg" alt="Portrait of the artist, Nhu" decoding="async" />
      </div>
      <div className="artist-text">
        <div className="label">The artist</div>
        <h2 className="section-title">Nhu</h2>
        {bio.map((para) => <p key={para.slice(0, 24)}>{para}</p>)}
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
function useScrollMotion(setNight) {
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

    const works = document.getElementById("works");
    const worksIo = new IntersectionObserver(
      ([e]) => { if (!e.isIntersecting) setNight(0); },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    worksIo.observe(works);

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
      io.disconnect(); nightIo.disconnect(); worksIo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [setNight]);
}

/* ---------- Music ---------- */
// One audio element for the whole visit: browsers (iOS especially) only let
// an element play once a tap has started it, so each next piece is swapped
// into the same element rather than started on a fresh one.
//
// The music runs through a small Web Audio mixer (filter -> gain). That lets
// it sit underneath Nhu's voice: quieter, with its brightness rolled off so it
// doesn't compete with speech. It also makes fades work on iPhones, where
// Safari ignores an audio element's volume.
const VOLUME = 0.55;      // music on its own
const BED = 0.2;          // music under Nhu's voice (about -14 dB lower)
const BED_TONE = 1200;    // Hz; softens the piano under speech
const OPEN_TONE = 20000;  // Hz; no filtering

const mixer = { el: null, ctx: null, gain: null, filter: null };
if (import.meta.env.DEV) window.__mixer = mixer; // for checking the mix in development

// Call from inside a click: browsers only let audio start after a tap.
function unlockAudio() {
  if (!mixer.el) {
    mixer.el = new Audio();
    mixer.el.preload = "auto";
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!mixer.ctx && AC) {
    try {
      const ctx = new AC();
      const source = ctx.createMediaElementSource(mixer.el);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.Q.value = 0.5;
      filter.frequency.value = OPEN_TONE;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      source.connect(filter).connect(gain).connect(ctx.destination);
      Object.assign(mixer, { ctx, gain, filter });
    } catch { /* fall back to the element's own volume */ }
  }
  if (mixer.ctx && mixer.ctx.state === "suspended") mixer.ctx.resume();
  return mixer;
}

// Smoothly move the music to a volume and tone
function setMix(level, tone, seconds) {
  if (mixer.ctx) {
    const t = mixer.ctx.currentTime;
    mixer.gain.gain.cancelScheduledValues(t);
    mixer.gain.gain.setTargetAtTime(level, t, seconds / 3);
    mixer.filter.frequency.cancelScheduledValues(t);
    mixer.filter.frequency.setTargetAtTime(tone, t, seconds / 3);
  } else if (mixer.el) {
    mixer.el.volume = level;
  }
}

function useMusic(on, duck) {
  const [track, setTrack] = useState(0);
  const stopTimer = useRef(null);
  const audible = on || duck; // the music also plays as a bed under Nhu's voice

  useEffect(() => {
    clearTimeout(stopTimer.current);
    if (!audible) {
      if (mixer.el && !mixer.el.paused) {
        setMix(0, OPEN_TONE, 1.2);
        stopTimer.current = setTimeout(() => mixer.el.pause(), 1500);
      }
      return;
    }
    const el = unlockAudio().el;
    if (!el.onended) el.onended = () => setTrack((t) => (t + 1) % playlist.length);
    const src = playlist[track].src;
    if (!el.src.endsWith(src)) el.src = src;
    el.play().then(() => {
      // Under the voice: quieter and softer. On its own: full and open.
      if (duck) setMix(BED, BED_TONE, 0.8);
      else setMix(VOLUME, OPEN_TONE, 1.5);
    }).catch(() => {});
  }, [audible, duck, track]);

  // Don't keep playing in a tab nobody is looking at
  useEffect(() => {
    const onVis = () => {
      const el = mixer.el;
      if (!el || !audible) return;
      if (document.hidden) el.pause();
      else el.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [audible]);

  useEffect(() => () => { clearTimeout(stopTimer.current); if (mixer.el) mixer.el.pause(); }, []);
  return playlist[track];
}

export default function App() {
  const [entered, setEntered] = useState(() => {
    // A link straight to a section (e.g. /#collection) skips the gate
    if (typeof location !== "undefined" && location.hash.length > 1) return true;
    try { return sessionStorage.getItem("entered") === "1"; } catch { return false; }
  });
  const [open, setOpen] = useState(null); // index of the painting in the lightbox
  const [night, setNight] = useState(0); // which work is mid-screen (0 = outside the works)
  const [message, setMessage] = useState("");
  const [sound, setSound] = useState(false);

  useScrollMotion(setNight);
  const voice = useVoice();
  const piece = useMusic(sound, voice.playing !== null);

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
    <VoiceContext.Provider value={voice}>
      <div className="grain" aria-hidden="true" />
      {!entered && <Intro onEnter={enter} />}
      <Nav />
      <div className={"hud" + (night ? " show" : "")} aria-hidden="true">
        <span className="label">Work</span>
        <span className="hud-num">{pad(night || 1)}</span>
        <span className="hud-bar"><span style={{ transform: `scaleY(${(night || 0) / N})` }} /></span>
        <span className="label">{N}</span>
      </div>
      <button className={"sound" + (sound ? " on" : "")} onClick={() => { if (!sound) unlockAudio(); setSound(!sound); }}
        aria-pressed={sound} title={piece.piece}>
        <span className="sound-bars" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="label">Sound {sound ? "on" : "off"}</span>
      </button>
      <main>
        <Hero />
        <Works onOpen={setOpen} onInquire={inquire} />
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
          Music: Satie, Gymnopédie No. 1 (Robin Alciatore, Musopen); Debussy, Clair de lune (Laurens Goedhart)
          and La fille aux cheveux de lin (Marcelle Meyer, 1956); Schumann, Träumerei (Musopen); Chopin,
          Nocturne Op. 9 No. 2 (Musopen, CC0). Public-domain recordings via Wikimedia Commons.
        </span>
      </footer>
      {open !== null && <Lightbox idx={open} onNavigate={setOpen} onClose={close} onInquire={inquire} />}
    </VoiceContext.Provider>
  );
}
