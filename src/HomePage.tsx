import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ClipVideo } from "./ClipVideo";
import { ALL_PROJECTS, HOME_PROJECTS, Project } from "./data";
import { MobileMenu } from "./MobileMenu";
import { toggleMotion, useMotionPaused } from "./motion";
import { NavLinks } from "./NavLinks";
import { Playground } from "./Playground";
import { ProjectBadges, ProtectedTag } from "./ProjectBadges";
import { readingMinutes } from "./readingTime";
import { RESUME, SiteFooter } from "./SiteFooter";
import { SkipLink } from "./SkipLink";
import { useSmoothScroll } from "./smoothScroll";
import { useOnScreen } from "./useOnScreen";
import "./HomePage.css";


// All at one height. The files are 112 pixels tall.
const LOGO_HEIGHT = 28;
const LOGOS: [file: string, name: string, width: number][] = [
  ["commercial-bank", "Commercial Bank of Ceylon PLC", 455],
  ["orysys", "Orysys", 487],
  ["virtusa", "Virtusa", 480],
  ["vip-travels", "VIP Travels Sri Lanka", 321],
  ["kapuli", "Kapuli", 580],
  ["nimi", "Nimi", 208],
  ["aussie-life-education", "Aussie Life Education", 554],
  ["neo-creative", "Neo Creative", 362],
  ["subee-clothing", "Subee Clothing", 102],
  ["a-taste-of-heaven", "A Taste of Heaven", 365],
  ["shuttle-inter", "Shuttle Inter", 313],
  ["esp-academy", "ESP Academy", 422],
  ["salon-zero", "Salon Zero", 92],
];

interface Entry {
  name: string;
  /** The role, type or organiser. */
  detail: string;
  when: string;
  text?: string;
}

const EXPERIENCE: Entry[] = [
  {
    name: "Orysys Ltd",
    detail: "UI/UX Engineer",
    when: "Dec 2023 to present",
    text: "I design banking products, and build and maintain Commercial Bank's component library.",
  },
  {
    name: "Virtusa",
    detail: "Associate Engineer, Technology (UI)",
    when: "Jun 2022 to Nov 2023",
    text: "I designed and built web applications in Angular and React.",
  },
];

const CERTIFICATIONS: Entry[] = [
  { name: "Tier 1 UX Designer", detail: "Bootcamp", when: "2026" },
  { name: "UI Designer", detail: "Bootcamp", when: "2026" },
  { name: "Accreditation (Business)", detail: "AWS Partner", when: "2022" },
  { name: "Cloud Economics Accreditation", detail: "AWS Partner", when: "2022" },
];

const AWARDS: Entry[] = [
  {
    name: "Payments Solution Award",
    detail: "Asian Banking & Finance Awards",
    when: "2024",
    text: "Won as part of the ComBank RemitPlus team.",
  },
];

const work = HOME_PROJECTS.map((item) => ({
  ...item,
  project: ALL_PROJECTS.find((project) => project.id === item.id)!,
}));
const FIRST = 4;

// One row of logos that slides sideways without an end. The second copy fills
// the gap that the first one leaves.
function Logos() {
  const paused = useMotionPaused();
  const row = (copy: boolean) => (
    <ul aria-hidden={copy}>
      {LOGOS.map(([file, name, width]) => (
        <li key={file}>
          <img
            src={`/logos/${file}.png`}
            alt={copy ? "" : name}
            width={Math.round((width / 112) * LOGO_HEIGHT)}
            height={LOGO_HEIGHT}
          />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="home-wide" aria-label="Companies and clients I have worked with">
      <div className={paused ? "home-logos is-paused" : "home-logos"}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

function WorkItem({
  project,
  text,
  images,
  onShow,
}: {
  project: Project;
  text: string;
  images: string[];
  onShow: (id: string) => void;
}) {
  const thumb = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(thumb, { threshold: 0.6 });
  useEffect(() => {
    if (onScreen) onShow(project.id);
  }, [onScreen, onShow, project.id]);
  const paused = useMotionPaused();
  const to = `/work/${project.id}`;
  const facts = [
    ["Year", project.year],
    ["Role", project.role],
    ["Scope", project.scope],
  ];
  return (
    <article className="home-project" id={project.id}>
      <div className="home-project-text">
        <h3>
          <Link to={to}>{project.title}</Link>
          {project.protected && <span className="home-hidden">, protected</span>}
        </h3>
        <p>{text}</p>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link to={to} className="home-button" aria-label={`View case study: ${project.title}`}>
          View case study
        </Link>
        <ProjectBadges
          id={project.id}
          minutes={readingMinutes(project)}
          countView={false}
        />
      </div>
      <div className="home-project-media">
        {/* The title and the button already link here, so this one stays out of the tab order. */}
        <Link to={to} className="home-project-images" tabIndex={-1} aria-hidden="true">
          <div className="home-thumb" ref={thumb}>
            <img src={project.thumbImage} alt="" width={1680} height={1110} loading="lazy" />
            {project.thumbVideo && <ClipVideo src={project.thumbVideo} playing={onScreen && !paused} />}
            {project.protected && <ProtectedTag />}
          </div>
          {images.map((src) => (
            <img key={src} src={src} alt="" loading="lazy" />
          ))}
        </Link>
        {project.thumbVideo && (
          <button
            type="button"
            className="home-pause"
            aria-label={paused ? "Play the animations" : "Pause the animations"}
            onClick={toggleMotion}
          >
            <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M3 1l8 5-8 5z" : "M2 1h3v10H2zM7 1h3v10H7z"} />
            </svg>
          </button>
        )}
      </div>
    </article>
  );
}

// Stays open until the visitor closes it, also after a visit to a project or a reload.
const OPEN_KEY = "work-open";
const wasOpen = () => {
  try {
    return sessionStorage.getItem(OPEN_KEY) === "1";
  } catch {
    return false;
  }
};

function Work({ goTo }: { goTo: (target: HTMLElement) => void }) {
  const [open, setOpen] = useState(wasOpen);
  const [current, setCurrent] = useState(work[0].id);
  const section = useRef<HTMLElement>(null);
  const onScreen = useOnScreen(section, { rootMargin: "-38% 0px -60% 0px" });
  const shown = open ? work : work.slice(0, FIRST);
  const button = useRef<HTMLButtonElement>(null);
  const toggle = () => {
    try {
      sessionStorage.setItem(OPEN_KEY, open ? "" : "1");
    } catch {
      // Storage can be blocked. The button still works.
    }
    setOpen(!open);
    // Closing removes screens of content above the button, so bring it back.
    if (open) {
      requestAnimationFrame(() =>
        button.current?.scrollIntoView({
          block: "center",
          behavior: "instant" as unknown as ScrollBehavior,
        }),
      );
    }
  };
  return (
    <section id="work" className="home-wide" aria-label="Work" ref={section}>
      <div className="home-heading">
        <h2>Work</h2>
        <p>Products I designed for companies and clients. I built the front end for some of them too.</p>
      </div>
      {/* Shows which project is on screen, and jumps to the others. */}
      <nav className="home-dots" aria-label="Projects" hidden={!onScreen}>
        {shown.map(({ id, project }) => (
          <button
            key={id}
            type="button"
            aria-label={project.title}
            aria-current={id === current || undefined}
            onClick={() => goTo(document.getElementById(id)!)}
          />
        ))}
      </nav>
      {shown.map((item) => (
        <WorkItem key={item.id} {...item} onShow={setCurrent} />
      ))}
      <button
        ref={button}
        type="button"
        className="home-button home-more"
        aria-expanded={open}
        onClick={toggle}
      >
        {open ? "View less" : "View more"}
      </button>
    </section>
  );
}

// Name, role or organiser, period, then one line about it. Always in this order.
function Entries({ items }: { items: Entry[] }) {
  return (
    <ul className="home-list">
      {items.map(({ name, detail, when, text }) => (
        <li key={name}>
          <strong>{name}</strong>
          <span>{detail}</span>
          <time>{when}</time>
          {text && <p>{text}</p>}
        </li>
      ))}
    </ul>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="home-row">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

export default function HomePage() {
  const scrollToSection = useSmoothScroll();
  const { hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // The top bar is clear over the intro and gets a background after it.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Opens at the section when arriving from another page. Links on this page
  // scroll by themselves.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" as unknown as ScrollBehavior });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (event: React.MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    window.history.replaceState(window.history.state, "", id === "top" ? "/" : `/#${id}`);
    scrollToSection(target);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };
  const jump = (id: string, label: React.ReactNode) => (
    <a href={id === "top" ? "/" : `#${id}`} onClick={(event) => goTo(event, id)}>
      {label}
    </a>
  );

  return (
    <div className="home" id="top">
      <SkipLink />
      <header className={scrolled ? "home-nav is-scrolled" : "home-nav"}>
        <div className="home-wide">
          <strong>
            {jump(
              "top",
              "Kushani Sasiprabha",
            )}
          </strong>
          <NavLinks>
            {jump("work", "Work")}
            {jump("playground", "Playground")}
            {jump("about", "About")}
            {jump("contact", "Contact")}
          </NavLinks>
          <MobileMenu onGo={goTo} />
        </div>
      </header>

      <main id="content" tabIndex={-1}>
        <div className="home-wide home-intro">
          <h1>
            I'm <strong>Kushani Sasiprabha</strong>, a UI/UX engineer who
            designs interfaces and bridges the gap between design and code
          </h1>
          <p>
            I take mobile apps and websites from the first screens to a working front end. My work
            covers fintech, travel and tourism, and e-commerce, along with design systems and
            component libraries.
          </p>
        </div>

        <Logos />
        <Work goTo={scrollToSection} />

        <Playground />

        <section id="about" className="home-wide home-about" aria-label="About">
          <div className="home-heading">
            <h2>About</h2>
          </div>
          <div className="home-about-me">
            <div className="home-summary">
              <p>
                I've been <mark>designing and building products for over four years</mark>, most of
                them in banking. Because I do both, I know how a screen will be built while I'm
                still drawing it.
              </p>
              <p>
                At Orysys, I design and build products for Commercial Bank of Ceylon PLC, from a
                trading portal to the bank's component library. In my own time I make the tools I
                need.
              </p>
            </div>
            <img
              src="/kushani-portrait.webp"
              alt="Pencil portrait of Kushani"
              width={720}
              height={931}
              loading="lazy"
            />
          </div>
          <Row title="Experience">
            <Entries items={EXPERIENCE} />
          </Row>
          <Row title="Certifications">
            <Entries items={CERTIFICATIONS} />
          </Row>
          <Row title="Award">
            <Entries items={AWARDS} />
          </Row>
          <Row title="Resume">
            <p>My resume has the details of each project, with dates and tools.</p>
            <a className="home-button" href={RESUME} target="_blank" rel="noreferrer">
              View resume
            </a>
          </Row>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
