import { hero } from "./data/hero";
import { IconPlane } from "./Icons";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="roam-hero" id="top" aria-labelledby="roam-hero-title">
      <div className="roam-wrap roam-hero__inner">
        <div className="roam-hero__text">
          <p className="roam-hero__eyebrow">{hero.eyebrow}</p>
          <h1 id="roam-hero-title">{hero.title}</h1>
          <a className="roam-btn" href={hero.mapHref} target="_blank" rel="noreferrer">
            {hero.button}
          </a>
        </div>

        <div className="roam-hero__art" aria-hidden="true">
          <svg viewBox="0 0 320 320" className="roam-globe">
            <circle cx="160" cy="160" r="120" />
            <ellipse cx="160" cy="160" rx="52" ry="120" />
            <path d="M40 160h240M62 100h196M62 220h196" />
          </svg>
          <span className="roam-plane">
            <IconPlane />
          </span>
        </div>
      </div>
    </section>
  );
}
