"use client";

import React from "react";
import Image from "next/image";

/* ── Types ── */
interface Social { slug: string; href: string; }
interface Skill  { name: string; slug: string; color?: string; }
interface Project {
  title: string; tech: string; description: string;
  image?: string; siteLink?: string; repoLink?: string; glow?: string;
}
interface ExtraItem { title: string; meta?: string; text?: string; }
interface ExtraSection { title: string; navLabel?: string; items: ExtraItem[]; }
interface Profile {
  wordmark: string; wordmarkSuffix: string; nameDisplay: string; role: string;
  location: string; availability: string; eyebrow: string;
  headlineLine1: string; headlineGradient: string; bio: string;
  ctaLabel: string; ctaHref: string; email: string;
  socials: Social[]; footerSocials: Social[];
  contactTitle: string; contactText: string; contactCta: string; footerNote: string;
}
export interface PortfolioData {
  profile: Profile;
  skillsTitle: string; skills: Skill[];
  projectsTitle: string; projectsSubtitle: string; projects: Project[];
  extraSections: ExtraSection[];
}

/* ── Helpers ── */
function richText(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}

function Mark({ slug, size = 24, color = "15140F", label }: { slug: string; size?: number; color?: string; label?: string }) {
  const [failed, setFailed] = React.useState(false);
  if (failed) {
    return (
      <span style={{ fontFamily: "var(--f-mono)", fontWeight: 700, fontSize: size * 0.42, letterSpacing: "0.02em" }}>
        {(label || slug).slice(0, 3).toUpperCase()}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${slug}/${color}`}
      alt={slug}
      width={size}
      height={size}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

const Arrow = () => (
  <svg className="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

const NAV_FIXED_HEAD = [
  { name: "Sobre",    href: "#about"    },
  { name: "Stack",    href: "#skills"   },
  { name: "Projetos", href: "#projects" },
];

/* ── TopBar ── */
function TopBar({ p, nav }: { p: Profile; nav: { name: string; href: string }[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a href="#top" className="brand">{p.wordmark}<span className="dot">{p.wordmarkSuffix}</span></a>
        <nav className={"topnav" + (open ? " open" : "")}>
          {nav.map((l, i) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)}>
              <span className="idx">{String(i + 1).padStart(2, "0")}</span>{l.name}
            </a>
          ))}
          <span className="status"><span className="pulse" />{p.availability}</span>
        </nav>
        <button className="burger" onClick={() => setOpen((v) => !v)}>{open ? "Fechar" : "Menu"}</button>
      </div>
    </header>
  );
}

/* ── Hero ── */
function Hero({ p }: { p: Profile }) {
  const names = p.nameDisplay.split(" ");
  return (
    <section id="about" className="hero">
      <div className="wrap">
        <div className="hero-meta mono reveal">
          <span>{p.role}</span>
          <span>{p.location}</span>
          <span>©{new Date().getFullYear()}</span>
        </div>
        <h1>
          <span className="line">{names[0]}</span>
          <span className="line">{names.slice(1).join(" ")}<span className="accent">.</span></span>
        </h1>
        <div className="hero-bottom">
          <div className="hero-bio reveal">
            <p style={{ fontFamily: "var(--f-display)", fontWeight: 600, fontSize: "clamp(1.3rem,2.4vw,1.9rem)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: "0 0 22px" }}>
              {p.headlineLine1} <span style={{ color: "var(--accent)" }}>{p.headlineGradient}</span>
            </p>
            <p style={{ margin: 0, color: "var(--ink-70)" }}>{richText(p.bio)}</p>
          </div>
          <div className="hero-actions reveal">
            <a href={p.ctaHref} className="btn">{p.ctaLabel} <Arrow /></a>
            <div className="hero-socials">
              {p.socials.map((s) => (
                <a key={s.slug} href={s.href} target="_blank" rel="noreferrer">{s.slug}↗</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Marquee ── */
function Marquee({ skills }: { skills: Skill[] }) {
  const items = skills.map((s) => s.name);
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((name, i) => <span key={i}>{name}</span>)}
      </div>
    </div>
  );
}

/* ── Section heading ── */
function SectionHead({ num, title }: { num: string; title: string }) {
  return (
    <div className="sec-head reveal">
      <span className="sec-num">({num})</span>
      <h2 className="sec-title">{title}</h2>
      <span className="sec-rule" />
    </div>
  );
}

/* ── Skills ── */
function Skills({ title, skills, num }: { title: string; skills: Skill[]; num: string }) {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead num={num} title={title} />
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div className="skill-row reveal" key={s.name}>
              <span className="s-ic"><Mark slug={s.slug} size={24} label={s.name} /></span>
              <span className="s-name">{s.name}</span>
              <span className="s-tag">{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Projects ── */
function Projects({ title, projects, num }: { title: string; projects: Project[]; num: string }) {
  const previewRef = React.useRef<HTMLDivElement>(null);
  const [src, setSrc] = React.useState<string | null>(null);

  React.useEffect(() => {
    projects.forEach((p) => {
      if (p.image) { const im = new window.Image(); im.src = p.image; }
    });
  }, [projects]);

  const move = (e: React.MouseEvent) => {
    const el = previewRef.current; if (!el) return;
    el.style.left = e.clientX + "px";
    el.style.top  = e.clientY + "px";
  };

  return (
    <section id="projects" className="section" onMouseMove={move}>
      <div className="wrap">
        <SectionHead num={num} title={title} />
        <div className="proj-list" onMouseLeave={() => setSrc(null)}>
          {projects.map((proj, i) => (
            <div className="proj-row" key={proj.title} onMouseEnter={() => setSrc(proj.image || null)}>
              <span className="proj-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="proj-main">
                <span className="proj-title">{proj.title}</span>
                <span className="proj-tech">{proj.tech}</span>
              </div>
              <div className="proj-links">
                {proj.siteLink && (
                  <a href={proj.siteLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Ver↗</a>
                )}
                {proj.repoLink && (
                  <a href={proj.repoLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Code</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={"proj-preview" + (src ? " on" : "")} ref={previewRef} aria-hidden="true">
        {src && <Image src={src} alt="" fill style={{ objectFit: "cover" }} />}
      </div>
    </section>
  );
}

/* ── Extra info sections ── */
function InfoSection({ id, num, title, items }: { id: string; num: string; title: string; items: ExtraItem[] }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <SectionHead num={num} title={title} />
        <div className="info-list">
          {(items || []).map((it, i) => (
            <div className="info-row reveal" key={i}>
              <div className="info-main">
                <span className="info-title">{it.title}</span>
                {it.text && <span className="info-text">{richText(it.text)}</span>}
              </div>
              {it.meta && <span className="info-meta">{it.meta}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact({ p, num }: { p: Profile; num: string }) {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <span className="sec-num reveal" style={{ display: "block", marginBottom: 18 }}>({num}) — Contato</span>
        <h2 className="reveal">{p.contactTitle}</h2>
        <p className="reveal" style={{ maxWidth: "52ch", fontSize: "clamp(1.05rem,1.6vw,1.25rem)", color: "var(--ink-70)", margin: "0 0 44px" }}>
          {p.contactText}
        </p>
        <a className="mail-link reveal" href={`mailto:${p.email}`}>{p.email} ↗</a>
        <div className="contact-foot">
          <span className="mono-sm">© {new Date().getFullYear()} {p.nameDisplay} — {p.footerNote}</span>
          <div className="socs">
            {p.footerSocials.map((s) => (
              <a key={s.slug} href={s.href} target="_blank" rel="noreferrer">{s.slug}↗</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Root ── */
export function PortfolioPage({ data }: { data: PortfolioData }) {
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current; if (!root) return;
    setTimeout(() => root.querySelectorAll(".hero h1 .line").forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = (0.15 + i * 0.1) + "s";
      el.classList.add("in");
    }), 80);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const sibs = [...e.target.parentElement!.querySelectorAll(":scope > .reveal")];
          (e.target as HTMLElement).style.transitionDelay = (Math.max(0, sibs.indexOf(e.target)) * 0.06) + "s";
          e.target.classList.add("in"); io.unobserve(e.target);
        }
      });
    }, { rootMargin: "-60px" });
    const attach = () => root.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    const t1 = setTimeout(attach, 120), t2 = setTimeout(attach, 650);
    return () => { clearTimeout(t1); clearTimeout(t2); io.disconnect(); };
  }, []);

  const p = data.profile;
  const extra = Array.isArray(data.extraSections) ? data.extraSections : [];
  const pad = (n: number) => String(n).padStart(2, "0");
  const nav = [
    ...NAV_FIXED_HEAD,
    ...extra.map((s, i) => ({ name: s.navLabel || s.title, href: `#extra-${i}` })),
    { name: "Contato", href: "#contact" },
  ];
  const contactNum = pad(4 + extra.length);

  return (
    <div id="top" ref={rootRef}>
      <TopBar p={p} nav={nav} />
      <Hero p={p} />
      <Marquee skills={data.skills} />
      <Skills title={data.skillsTitle} skills={data.skills} num="02" />
      <Projects title={data.projectsTitle} projects={data.projects} num="03" />
      {extra.map((s, i) => (
        <InfoSection key={i} id={`extra-${i}`} num={pad(4 + i)} title={s.title} items={s.items} />
      ))}
      <Contact p={p} num={contactNum} />
    </div>
  );
}
