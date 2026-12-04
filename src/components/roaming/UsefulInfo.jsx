import Reveal from "../business/Reveal";
import { infoCards, infoTitle } from "./data/info";
import { IconArrow } from "./Icons";
import "./UsefulInfo.css";

export default function UsefulInfo() {
  return (
    <section className="roam-section roam-info" id="info" aria-labelledby="roam-info-title">
      <div className="roam-wrap">
        <h2 className="roam-title" id="roam-info-title">
          {infoTitle}
        </h2>

        <ul className="roam-info__grid">
          {infoCards.map((card, i) => (
            <li key={card.id}>
              <Reveal delay={i * 100} className="roam-info__reveal">
                <a className="roam-info__card" href={card.href} target="_blank" rel="noreferrer">
                  <h3>{card.title}</h3>
                  {card.text && <p>{card.text}</p>}
                  <span className="roam-info__more">
                    {card.more}
                    <IconArrow />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
