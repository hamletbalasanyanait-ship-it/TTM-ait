import Reveal from "../business/Reveal";
import TariffTable from "./TariffTable";
import { flags } from "./Flags";
import { bestTariffs } from "./data/tariffs";
import "./BestTariffs.css";

export default function BestTariffs() {
  return (
    <section
      className="roam-section roam-section--soft roam-bt"
      id="best"
      aria-labelledby="roam-bt-title"
    >
      <div className="roam-wrap">
        <h2 className="roam-title" id="roam-bt-title">
          {bestTariffs.title}
        </h2>

        <Reveal className="roam-bt__box">
          <TariffTable
            head={
              <>
                <span className="roam-bt__flags">
                  {bestTariffs.flags.map((code) => {
                    const Flag = flags[code];
                    return <Flag key={code} />;
                  })}
                </span>
                <span className="roam-bt__ops">{bestTariffs.operators}</span>
                <span className="roam-bt__list">
                  {bestTariffs.listLabel}{" "}
                  <a href={bestTariffs.listHref} target="_blank" rel="noreferrer">
                    {bestTariffs.listLink}
                  </a>
                </span>
              </>
            }
            rows={bestTariffs.rows}
            footnote={bestTariffs.note}
          />
        </Reveal>
      </div>
    </section>
  );
}
