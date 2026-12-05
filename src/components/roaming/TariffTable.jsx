import "./TariffTable.css";

// Shared tariff table: a head block, price rows and an optional footnote.
export default function TariffTable({ head, rows, footnote }) {
  return (
    <div className="roam-table">
      {head && <div className="roam-table__head">{head}</div>}
      <dl className="roam-table__rows">
        {rows.map((row) => (
          <div className="roam-table__row" key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              <strong>{row.value}</strong> {row.unit}
            </dd>
          </div>
        ))}
      </dl>
      {footnote && <p className="roam-table__note">{footnote}</p>}
    </div>
  );
}
