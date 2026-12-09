import { useEffect, useState } from "react";
import { profile, about, focus, featured, projects, skills, education } from "./data.js";

const links = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function Header() {
  const [theme, toggle] = useTheme();
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href="#top" onClick={close}>
          <span className="mark">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <nav aria-label="Main" className={`nav ${menu ? "open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button type="button" className="pill" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button
            type="button"
            className="pill menu-btn"
            aria-expanded={menu}
            aria-label="Toggle menu"
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Portrait() {
  const [failed, setFailed] = useState(false);
  const showInitials = failed || !profile.photo;
  return (
    <div className="portrait" aria-hidden={showInitials}>
      {showInitials ? (
        <span className="portrait-initials">{profile.initials}</span>
      ) : (
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div className="hero-text">
        <p className="status">
          <span className="dot" /> {profile.status}
        </p>
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href="#work">View my work</a>
          <a className="btn" href="#contact">Contact me</a>
          <a className="btn ghost" href={profile.cv} target="_blank" rel="noreferrer">CV</a>
        </div>
        <p className="meta">{profile.name}, {profile.title}, {profile.location}</p>
      </div>
      <Portrait />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section wrap">
      <div className="section-head">
        <h2>About</h2>
      </div>
      <div className="about">
        <div className="prose">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="edu" aria-label="Education">
          {education.map((e) => (
            <li key={e.title}>
              <strong>{e.title}</strong>
              <span>{e.place}</span>
              <em>{e.when}</em>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid3">
        {focus.map((f) => (
          <article key={f.title} className="card">
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <ul className="bullets">
              {f.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function Featured() {
  const [open, setOpen] = useState(false);
  return (
    <article className="feature">
      <div className="feature-top">
        <h3>{featured.title}</h3>
        <span className="chip">{featured.tag}</span>
      </div>
      <p className="summary">{featured.summary}</p>
      <Tags items={featured.stack} />
      <button type="button" className="toggle" aria-expanded={open} aria-controls="featured-details" onClick={() => setOpen((o) => !o)}>
        {open ? "Hide details" : "How it works"}
      </button>
      {open && (
        <div id="featured-details" className="details">
          <div className="parts">
            {featured.parts.map((p) => (
              <div key={p.name}>
                <h4>{p.name}</h4>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <h4>What it does</h4>
          <ul className="bullets">
            {featured.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function Work() {
  return (
    <section id="work" className="section wrap">
      <div className="section-head">
        <h2>Featured projects</h2>
        <p>Django first, with earlier PHP and Laravel work.</p>
      </div>
      <Featured />
      <div className="grid2">
        {projects.map((p) => (
          <article key={p.title} className="card project">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <Tags items={p.stack} />
            <a className="link" href={p.href} target="_blank" rel="noreferrer">
              View source on GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section wrap">
      <div className="section-head">
        <h2>Skills</h2>
      </div>
      <div className="grid3">
        {skills.map((s) => (
          <article key={s.group} className="card">
            <h3>{s.group}</h3>
            <Tags items={s.items} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const items = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["Phone", profile.phoneDisplay, `tel:${profile.phone}`],
    ["GitHub", profile.githubHandle, profile.github],
  ];
  return (
    <section id="contact" className="wrap contact-wrap">
      <div className="contact">
        <h2>Looking for a Systems developer?</h2>
        <p>
          I am open to internships, attachments and junior roles. Send a short note about what you are building and I will reply.
        </p>
        <div className="actions">
          <a className="btn invert" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn outline" href={profile.cv} target="_blank" rel="noreferrer">View CV</a>
        </div>
        <dl className="contact-list">
          {items.map(([k, v, href]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                <a href={href} target={k === "GitHub" ? "_blank" : undefined} rel="noreferrer">{v}</a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>&copy; {new Date().getFullYear()} {profile.name}. {profile.location}.</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
