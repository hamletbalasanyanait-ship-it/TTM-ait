import Reveal from "../business/Reveal";
import { features, featuresTitle } from "./data/features";
import { featureIcons } from "./Icons";
import "./Features.css";

export default function Features() {
  return (
    <section
      className="roam-section roam-section--soft roam-ft"
      id="countries"
      aria-labelledby="roam-ft-title"
    >
      <div className="roam-wrap">
        <h2 className="roam-title" id="roam-ft-title">
          {featuresTitle}
        </h2>

        <ul className="roam-ft__grid">
          {features.map((item, i) => {
            const Icon = featureIcons[item.id];
            return (
              <li key={item.id}>
                <Reveal delay={i * 90}>
                  <article className="roam-ft__item">
                    <span className="roam-ft__icon">
                      <Icon />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
