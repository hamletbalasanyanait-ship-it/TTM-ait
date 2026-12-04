import Reveal from "../business/Reveal";
import { packages, packagesTitle } from "./data/packages";
import "./Packages.css";

export default function Packages() {
  return (
    <section className="roam-section roam-pk" id="packages" aria-labelledby="roam-pk-title">
      <div className="roam-wrap">
        <h2 className="roam-title" id="roam-pk-title">
          {packagesTitle}
        </h2>

        <ul className="roam-pk__grid">
          {packages.map((pkg, i) => (
            <li key={pkg.id}>
              <Reveal delay={i * 80} className="roam-pk__reveal">
                <a className="roam-pk__card" href={pkg.href} target="_blank" rel="noreferrer">
                  <span className="roam-pk__name">{pkg.name}</span>
                  <span className="roam-pk__size">{pkg.size}</span>
                  {pkg.note && <span className="roam-pk__note">{pkg.note}</span>}
                  <span className="roam-pk__price">
                    <strong>{pkg.price}</strong> դրամ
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
