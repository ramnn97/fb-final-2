import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clapperboard } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead(
      "/work",
      "Our Work | Facebuilds",
      "Explore selected Facebuilds reels and creative work in video production, content creation and personal brand building.",
    ),
  component: WorkPage,
});

const reels = [
  "https://www.instagram.com/reel/C8URSfANPWs/",
  "https://www.instagram.com/reel/DKhgfnutOjV/",
  "https://www.instagram.com/reel/DffFniJs-Nj/",
  "https://www.instagram.com/reel/Daep9b-tgWp/",
  "https://www.instagram.com/reel/DNbBKu-oXUm/",
  "https://www.instagram.com/reel/Dey4ZdyzcNW/",
  "https://www.instagram.com/reel/DfcTzFNM-kg/",
  "https://www.instagram.com/reel/DU8NJPkgdkW/",
];

function WorkPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(340);
  const [compact, setCompact] = useState(false);
  const reducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const updateStep = () => {
      setStep(Math.min(380, Math.max(220, window.innerWidth * 0.27)));
      setCompact(window.innerWidth <= 520);
    };
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(
      () => setActiveIndex((index) => (index + 1) % reels.length),
      4200,
    );
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const move = (direction: number) =>
    setActiveIndex((index) => (index + direction + reels.length) % reels.length);

  return (
    <main className="work-page">
      <header className="work-header">
        <Link to="/" className="work-brand" aria-label="FaceBuilds home">
          <img src="/logo-transparent.png" alt="FaceBuilds" />
        </Link>
        <nav className="work-nav" aria-label="Main navigation">
          <Link to="/work" aria-current="page">
            Work
          </Link>
          <Link to="/client">Client</Link>
          <Link to="/career">Career</Link>
          <Link to="/solutions">Solutions</Link>
        </nav>
        <Link to="/" className="work-back">
          <ArrowLeft size={14} aria-hidden="true" /> Back home
        </Link>
      </header>

      <section className="work-page-main" aria-labelledby="work-title">
        <div className="work-glow" aria-hidden="true" />
        <div className="work-heading">
          <p className="work-eyebrow">
            <Clapperboard size={13} aria-hidden="true" /> FaceBuilds / Selected reels
          </p>
          <h1 id="work-title">Our Work</h1>
          <p className="work-subtitle">
            A moving look at the stories, people, and moments we help bring to life.
          </p>
        </div>

        <div
          className="work-carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") move(1);
            if (event.key === "ArrowLeft") move(-1);
          }}
          aria-label="Instagram reel carousel. Use left and right arrow keys to browse."
          tabIndex={0}
        >
          {reels.map((url, index) => {
            let offset = (index - activeIndex + reels.length) % reels.length;
            if (offset > reels.length / 2) offset -= reels.length;
            const distance = Math.abs(offset);
            const visible = distance <= (compact ? 1 : 2);
            const scale = Math.max(0.82, 1 - distance * 0.075);
            const rotation = offset * -8;
            return (
              <article
                className={`work-card${visible ? "" : " is-hidden"}`}
                key={url}
                aria-hidden={!visible}
                style={{
                  zIndex: 10 - distance,
                  opacity: visible ? 1 - distance * 0.13 : 0,
                  filter: `brightness(${1 - distance * 0.12})`,
                  transform: `translate3d(calc(-50% + ${offset * step}px), ${distance * 14}px, 0) rotateY(${rotation}deg) rotateZ(${offset * -1.7}deg) scale(${scale})`,
                }}
              >
                <div className="work-card-frame">
                  <iframe
                    src={`${url}embed/`}
                    title={`FaceBuilds Instagram Reel ${String(index + 1).padStart(2, "0")}`}
                    loading={distance > 1 ? "lazy" : "eager"}
                    allow="autoplay; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <div className="work-card-top">
                  <span className="work-card-number">{String(index + 1).padStart(2, "0")}</span>
                  <a
                    className="work-card-link"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open reel ${index + 1} on Instagram`}
                  >
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="work-carousel-controls" aria-label="Reel carousel controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous reels">
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <span className="work-carousel-count" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} / {String(reels.length).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => move(1)} aria-label="Next reels">
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
        <p className="work-carousel-hint">
          Move through the work <span aria-hidden="true">·</span> Tap a card to open its reel
        </p>
      </section>
    </main>
  );
}
