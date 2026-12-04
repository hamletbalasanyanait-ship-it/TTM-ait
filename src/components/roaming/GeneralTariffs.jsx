import Reveal from "../business/Reveal";
import TariffTable from "./TariffTable";
import { generalTariffs, countriesNote } from "./data/tariffs";
import "./GeneralTariffs.css";

export default function GeneralTariffs() {
  return (
    <section className="roam-section roam-gt" id="tariffs" aria-labelledby="roam-gt-title">
      <div className="roam-wrap">
        <h2 className="roam-title" id="roam-gt-title">
          {generalTariffs.title}
        </h2>

        <Reveal className="roam-gt__box">
          <TariffTable
            head={
              <>
                {generalTariffs.listLabel}{" "}
                <a href={generalTariffs.listHref} target="_blank" rel="noreferrer">
                  {generalTariffs.listLink}
                </a>
              </>
            }
            rows={generalTariffs.rows}
            footnote={countriesNote}
          />
        </Reveal>
      </div>
    </section>
  );
}
