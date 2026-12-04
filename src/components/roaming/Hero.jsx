import { hero } from "./data/hero";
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
      </div>
    </section>
  );
}
