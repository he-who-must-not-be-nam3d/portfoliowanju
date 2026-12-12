import { useEffect, useRef, useState } from "react";
import { profile, buildMap, projects, clients, earlier, experience, toolbox } from "./data.js";

const links = [
  ["Work", "#work"],
  ["Clients", "#clients"],
  ["Experience", "#exp"],
  ["Contact", "#contact"],
];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function useMotion() {
  const [reduced, setReduced] = useState(() => {
    try {
      const saved = localStorage.getItem("motion");
      if (saved) return saved === "reduced";
    } catch {}
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    try { localStorage.setItem("motion", reduced ? "reduced" : "full"); } catch {}
  }, [reduced]);
  return [reduced, () => setReduced((r) => !r)];
}

function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} {...rest}>{children}</Tag>;
}

function Header() {
  const [theme, toggle] = useTheme();
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top" onClick={close}>{profile.first}<span className="brand-dot">&bull;</span></a>
        <nav aria-label="Main" className={`nav ${menu ? "open" : ""}`}>
          {links.map(([l, h]) => <a key={h} href={h} onClick={close}>{l}</a>)}
        </nav>
        <div className="tools">
          <a className="pill hide-sm" href={profile.cv} target="_blank" rel="noreferrer">CV &darr;</a>
          <a className="pill solid hide-sm" href={`mailto:${profile.email}`}>Email me ↗</a>
          <button type="button" className="pill" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button type="button" className="pill menu-btn" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Avatar() {
  const [failed, setFailed] = useState(false);
  const initials = failed || !profile.photo;
  return (
    <div className="avatar" aria-hidden={initials}>
      {initials ? <span>{profile.initials}</span> : (
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function SystemMap() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || document.documentElement.dataset.motion === "reduced") return;
    const id = setInterval(() => setActive((a) => (a + 1) % buildMap.length), 2600);
    return () => clearInterval(id);
  }, [auto]);
  const pick = (i) => { setAuto(false); setActive(i); };
  return (
    <div className="map">
      <p className="map-label">What I build</p>
      <ol className="map-row">
        {buildMap.map((n, i) => (
          <li key={n.label}>
            <button type="button" className={i === active ? "node on" : "node"} onClick={() => pick(i)} onMouseEnter={() => pick(i)} onFocus={() => pick(i)} aria-pressed={i === active}>
              <span className="node-n">{String(i + 1).padStart(2, "0")}</span>
              {n.label}
            </button>
          </li>
        ))}
      </ol>
      <p className="map-text" aria-live="polite">{buildMap[active].text}</p>
      <p className="map-hint">Hover or tap to see each kind of work.</p>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div>
        <Avatar />
        <h1>Hi, I&rsquo;m <em>{profile.first}.</em></h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="btn solid" href="#work">See my work &darr;</a>
          <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">Download CV &darr;</a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <p className="meta"><span className="dot" /> {profile.status}. Based in {profile.location}.</p>
      </div>
      <SystemMap />
    </section>
  );
}

function SectionHead({ n, label, children, intro }) {
  return (
    <Reveal className="head">
      <p className="eyebrow">{n} / {label}</p>
      <h2>{children}</h2>
      {intro && <p className="intro">{intro}</p>}
    </Reveal>
  );
}

function Modal({ index, onClose, onGo }) {
  const ref = useRef(null);
  const item = index == null ? null : projects[index];
  useEffect(() => {
    const d = ref.current;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
    document.body.style.overflow = item ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [item]);
  const key = (e) => {
    if (e.key === "ArrowRight") onGo(1);
    if (e.key === "ArrowLeft") onGo(-1);
  };
  return (
    <dialog ref={ref} className="modal" onClose={onClose} onKeyDown={key} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="modal-title">
      {item && (
        <div className="modal-body">
          <button type="button" className="modal-x" onClick={onClose}>Close &times;</button>
          <p className="eyebrow">{String(index + 1).padStart(2, "0")} / {item.area}</p>
          <h3 id="modal-title">{item.title}</h3>
          <p className="client">{item.client}{item.status ? ` \u00b7 ${item.status}` : ""}</p>
          <p>{item.summary}</p>
          <h4>What I built</h4>
          <ul className="modal-list">{item.details.map((d) => <li key={d}>{d}</li>)}</ul>
          <h4>Stack</h4>
          <Tags items={item.stack} />
          {item.link && <p><a className="more" href={item.link} target="_blank" rel="noreferrer">Visit project ↗</a></p>}
          <div className="modal-nav">
            <button type="button" className="pill" onClick={() => onGo(-1)}>&larr; Previous</button>
            <button type="button" className="pill" onClick={() => onGo(1)}>Next &rarr;</button>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Work() {
  const [open, setOpen] = useState(null);
  const go = (d) => setOpen((i) => (i + d + projects.length) % projects.length);
  return (
    <section id="work" className="section wrap">
      <SectionHead n="01" label="Work" intro="Systems I have built for schools and companies. Open a card for the detail.">
        What I&rsquo;ve <em>built.</em>
      </SectionHead>
      <div className="cards">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} className="card">
            <p className="eyebrow">{String(i + 1).padStart(2, "0")} / {p.area}</p>
            <div className="viz" aria-hidden="true"><code>{p.visual}</code></div>
            <h3>{p.title}</h3>
            <p className="client">{p.client}{p.status ? ` \u00b7 ${p.status}` : ""}</p>
            <p>{p.blurb}</p>
            <button type="button" className="more" onClick={() => setOpen(i)}>Read more ↗</button>
          </Reveal>
        ))}
      </div>
      <Reveal className="earlier">
        <h3>Earlier work</h3>
        <ul>
          {earlier.map((e) => (
            <li key={e.title}>
              <a href={e.href} target="_blank" rel="noreferrer">
                <strong>{e.title}</strong><span>{e.text}</span><em>{e.stack}</em>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <Modal index={open} onClose={() => setOpen(null)} onGo={go} />
    </section>
  );
}

function Clients() {
  return (
    <section id="clients" className="section wrap">
      <SectionHead n="02" label="Clients" intro="Websites and systems I have built for businesses and organizations.">
        Who I&rsquo;ve <em>built it for.</em>
      </SectionHead>
      <div className="cards">
        {clients.map((c) => (
          <Reveal as="article" key={c.name} className="card">
            <p className="eyebrow">{c.kind}</p>
            <h3>{c.name}</h3>
            {c.text && <p>{c.text}</p>}
            {c.href && <a className="more" href={c.href} target="_blank" rel="noreferrer">Visit site ↗</a>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="exp" className="section wrap">
      <SectionHead n="03" label="Experience and education" intro="Where I have studied and built things.">
        Where I&rsquo;ve <em>learned it.</em>
      </SectionHead>
      <ol className="timeline">
        {experience.map((e) => (
          <Reveal as="li" key={e.title}>
            <p className="when">{e.when}</p>
            <h3>{e.title}</h3>
            <p className="place">{e.place}</p>
            <p>{e.note}</p>
          </Reveal>
        ))}
      </ol>
      <Reveal className="toolbox">
        <h3>Toolbox</h3>
        <ul>{toolbox.map((t) => <li key={t}>{t}</li>)}</ul>
      </Reveal>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
  };
  return (
    <section id="contact" className="wrap contact-wrap">
      <Reveal className="contact">
        <p className="eyebrow">04 / Say hello</p>
        <h2>Hiring a <em>Django developer?</em></h2>
        <p className="intro">I am open to internships, attachments and junior roles. Send an email and I will get back to you.</p>
        <p className="email">{profile.email}</p>
        <div className="actions">
          <a className="btn invert" href={`mailto:${profile.email}`}>Email me ↗</a>
          <button type="button" className="btn outline" onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
          <a className="btn outline" href={profile.cv} target="_blank" rel="noreferrer">Download CV &darr;</a>
          <a className="btn outline" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <p className="phone">Phone: <a href={`tel:${profile.phone}`}>{profile.phoneDisplay}</a></p>
      </Reveal>
    </section>
  );
}

export default function App() {
  const [reduced, toggleMotion] = useMotion();
  return (
    <>
      <a className="skip" href="#work">Skip to my work</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Clients />
        <Experience />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>{profile.location}</span>
          <button type="button" className="linkbtn" onClick={toggleMotion} aria-pressed={reduced}>
            Reduce motion: {reduced ? "on" : "off"}
          </button>
          <span>&copy; {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>
    </>
  );
}

