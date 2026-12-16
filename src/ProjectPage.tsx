import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ALL_PROJECTS, ORDERED_PROJECTS, CaseSection, Project } from "./data";
import { getSections, readingMinutes } from "./readingTime";
import { MobileMenu } from "./MobileMenu";
import { SkipLink } from "./SkipLink";
import { SiteFooter } from "./SiteFooter";
import { useSmoothScroll } from "./smoothScroll";
import { FIGURES } from "./figures";
import { ProjectBadges, ProtectedTag } from "./ProjectBadges";
import NotFoundPage from "./NotFoundPage";
import "./ProjectPage.css";

function Paragraph({ text }: { text: string }) {
  return (
    <p>
      {text.split("**").map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
    </p>
  );
}

// The list picks the screenshot beside it. On phones each item shows its own.
function Features({ items }: { items: NonNullable<CaseSection["features"]> }) {
  const [open, setOpen] = useState(0);
  const { src, alt } = items[open];
  return (
    <div className="case-features">
      <ul>
        {items.map((item, i) => (
          <li key={item.title}>
            <button type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </button>
            <img src={item.src} alt={item.alt} loading="lazy" />
          </li>
        ))}
      </ul>
      <a href={src} target="_blank" rel="noreferrer">
        <img key={src} src={src} alt={alt} />
      </a>
    </div>
  );
}

function useActiveSection(ids: string) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = ids
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const update = () => {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const passed = elements.filter(
        (el) => el.getBoundingClientRect().top <= 180,
      );
      const current = atEnd
        ? elements[elements.length - 1]
        : passed[passed.length - 1] || elements[0];
      setActive(current?.id ?? "");
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return active;
}

// The thumbnail plays the same clip as the work cards. Clicking anywhere on it
// pauses or plays. With reduced motion it waits for the first click.
function Hero({ project }: { project: Project }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => ref.current?.play().catch(() => {});

  useEffect(() => {
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) play();
  }, []);

  if (!project.thumbVideo) {
    return (
      <div className="case-hero">
        <img src={project.thumbImage} alt={`${project.title} screens`} />
      </div>
    );
  }
  return (
    <div className="case-hero">
      <video
        ref={ref}
        src={project.thumbVideo}
        poster={project.thumbImage}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`Clip of ${project.title} being used`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={playing ? "Pause the clip" : "Play the clip"}
        onClick={() => (playing ? ref.current?.pause() : play())}
      >
        <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M3 1l8 5-8 5z"} />
        </svg>
      </button>
    </div>
  );
}

function LiveLink({ url }: { url: string }) {
  return (
    <a className="case-link" href={url} target="_blank" rel="noopener noreferrer">
      Visit live site
    </a>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const scrollToSection = useSmoothScroll();
  const sections = getSections(project);
  const details = (
    [
      ["Client", project.client],
      ["Role", project.role],
      ["Duration", project.duration ?? project.year],
      ["Scope", project.scope],
      ["Tools", project.tools?.join(", ")],
      ["Live site", project.liveUrl && <LiveLink url={project.liveUrl} />],
    ] as [string, React.ReactNode][]
  ).filter(([, value]) => value);

  const toc: { id: string; title: string; phase?: string }[] = [
    ...(project.summary ? [{ id: "overview", title: "Overview" }] : []),
    ...sections.map(({ id, title, phase }) => ({ id, title, phase })),
    ...(project.takeaways ? [{ id: "takeaways", title: "Takeaways" }] : []),
  ];
  const current = useActiveSection(toc.map((item) => item.id).join(" "));
  // While a clicked section is on its way, the sections in between aren't highlighted.
  const [clicked, setClicked] = useState("");
  const active = clicked || current;
  const goTo = (event: React.MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target || event.ctrlKey || event.metaKey || event.shiftKey) return;
    // Without this the browser jumps to the section before the scroll starts.
    event.preventDefault();
    window.history.replaceState(window.history.state, "", `#${id}`);
    setClicked(id);
    scrollToSection(target, () => setClicked(""));
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  };
  // Scrolling by hand takes over from the click.
  useEffect(() => {
    const clear = () => setClicked("");
    window.addEventListener("wheel", clear, { passive: true });
    window.addEventListener("touchmove", clear, { passive: true });
    return () => {
      window.removeEventListener("wheel", clear);
      window.removeEventListener("touchmove", clear);
    };
  }, []);
  const side = useRef<HTMLElement>(null);
  const next =
    ORDERED_PROJECTS[(ORDERED_PROJECTS.indexOf(project) + 1) % ORDERED_PROJECTS.length];

  // Keeps the current section in view when the contents are taller than the window.
  useEffect(() => {
    const link = side.current?.querySelector<HTMLElement>("[aria-current]");
    if (link) {
      side.current!.scrollTo({
        top: link.offsetTop - side.current!.clientHeight / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  useEffect(() => {
    const previous = document.title;
    document.title = `${project.title} | Kushani Sasiprabha`;
    return () => {
      document.title = previous;
    };
  }, [project]);

  return (
    <>
    <SkipLink />
    <div className="case">
      <aside className="case-side" ref={side}>
        <Link to="/#work" className="case-back">
          ← All work
        </Link>
        <MobileMenu />
        <nav aria-label="On this page">
          <ul className="case-toc">
            {toc.map(({ id, title, phase }) => (
              <li key={id}>
                {phase && <span>{phase}</span>}
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  onClick={(event) => goTo(event, id)}
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="case-main" id="content" tabIndex={-1}>
        <header>
          <h1>{project.title}</h1>
          {project.brief && <p className="case-tagline">{project.brief}</p>}
          <dl className="case-meta">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ProjectBadges
            id={project.id}
            minutes={readingMinutes(project)}
          />
        </header>
        {project.thumbImage && (
          <div className="case-top">
            <Hero project={project} />
            {project.protected && <ProtectedTag />}
          </div>
        )}
        {project.summary && (
          <section id="overview">
            <h2 className="case-title">Overview</h2>
            <Paragraph text={project.summary} />
          </section>
        )}

        {sections.map((section, index) => (
          <React.Fragment key={section.id}>
          {section.phase && <h2 className="case-phase">{section.phase}</h2>}
          <section id={section.id}>
            {/* Under a stage of the process, the sections are one level down. */}
            {React.createElement(
              sections.slice(0, index + 1).some(({ phase }) => phase) ? "h3" : "h2",
              { className: "case-title" },
              section.title,
            )}
            {section.body.map((paragraph) => (
              <Paragraph key={paragraph} text={paragraph} />
            ))}
            {section.points && (
              <ul className="case-points">
                {section.points.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.features && <Features items={section.features} />}
            {section.visual && (
              <div className="case-figure">
                {React.createElement(FIGURES[section.visual])}
              </div>
            )}
            {section.figures?.map((figure) => (
              <React.Fragment key={figure.src}>
                {figure.about && <Paragraph text={figure.about} />}
                <a className="case-figure" href={figure.src} target="_blank" rel="noreferrer">
                  <img
                    src={figure.src}
                    alt={figure.alt}
                    width={figure.size[0]}
                    height={figure.size[1]}
                    loading="lazy"
                  />
                </a>
              </React.Fragment>
            ))}
          </section>
          </React.Fragment>
        ))}

        {project.takeaways && (
          <section id="takeaways">
            <h2 className="case-title">Takeaways</h2>
            <div className="case-notes">
              {project.takeaways.map((note) => (
                <div key={note.title}>
                  <h3>{note.title}</h3>
                  <p>{note.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <nav className="case-end" aria-label="Next project">
          <Link to={`/work/${next.id}`}>
            Next project
            <strong>{next.title}</strong>
          </Link>
        </nav>
      </main>
    </div>
    <SiteFooter />
    </>
  );
}

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = ALL_PROJECTS.find((p) => p.id === id);

  useEffect(() => {
    // "instant" overrides the global smooth scrolling; TypeScript 4.9 lacks the value
    window.scrollTo({ top: 0, behavior: "instant" as unknown as ScrollBehavior });
  }, [id]);

  if (!project) return <NotFoundPage />;
  return <CaseStudy key={project.id} project={project} />;
}
