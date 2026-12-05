import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./Faq.css";

const topTabs = [
  { icon: "?", label: "Հաճախ տրվող հարցեր" },
  { icon: "⚙", label: "Սարքերի կարգավորումներ" },
  { icon: "☺", label: "Բաժանորդային սպասարկում" },
  { icon: "☰", label: "USSD հրահանգներ և օգտակար համարներ" },
];

const categories = [
  { id: "1", label: "Բջջային կապ" },
  { id: "2", label: "Team Բոնուս" },
  { id: "3", label: "Ինտերնետ" },
  { id: "4", label: "Ֆիքսված հեռախոսակապ և Տան համար" },
  { id: "5", label: "Վճարումներ" },
  { id: "6", label: "Անձնական գրասենյակ" },
];

const questions = {
  "1": [
    "USSD հրահանգներ",
    "Հաշվեկշռի ստուգում",
    "Փաստաթղթեր",
    "Լիմիտ",
    "SMS կարգավորումներ",
    "Ռոումինգ",
    "ԿՈՄԲՈ",
  ],
  "2": ["Հարց 1", "Հարց 2", "Հարց 3"],
  "3": ["Հարց 1", "Հարց 2", "Հարց 3"],
  "4": ["Հարց 1", "Հարց 2", "Հարց 3"],
  "5": ["Հարց 1", "Հարց 2", "Հարց 3"],
  "6": ["Հարց 1", "Հարց 2", "Հարց 3"],
};

function Item({ title }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={"faq-item" + (open ? " open" : "")}>
      <button
        className="faq-item-head"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{title}</span>
        <i aria-hidden="true" />
      </button>
      {open && <div className="faq-item-body">Այստեղ գրեք պատասխանը։</div>}
    </div>
  );
}

export default function Faq() {
  const { id = "1" } = useParams();
  const current = questions[id] ? id : "1";
  const [tab, setTab] = useState(0);

  return (
    <div className="faq">
      {/* Վերևի նկարազարդում + 4 քարտ */}
      <section className="faq-hero" aria-hidden="true">
        <div className="faq-hero-box" />
        <div className="faq-hero-dots" />
        <div className="faq-hero-ring" />
        <div className="faq-hero-red" />
      </section>

      <div className="faq-wrap">
        <div className="faq-tabs" role="tablist">
          {topTabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              aria-selected={tab === i}
              className={"faq-tab" + (tab === i ? " on" : "")}
              onClick={() => setTab(i)}
            >
              <span className="faq-tab-ico" aria-hidden="true">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        <nav className="faq-crumbs" aria-label="Breadcrumb">
          <Link to="/">Գլխավոր</Link>
          <span>›</span>
          <Link to="/">Անհատներին</Link>
          <span>›</span>
          <Link to="/faq">Օգնություն</Link>
          <span>›</span>
          <span>{topTabs[tab].label}</span>
        </nav>

        <h1 className="faq-title">{topTabs[tab].label}</h1>

        {tab === 0 ? (
          <div className="faq-body">
            <aside className="faq-side">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={"/faq/" + c.id}
                  className={c.id === current ? "on" : ""}
                >
                  <span>{c.label}</span>
                  {c.id === current && <i aria-hidden="true" />}
                </Link>
              ))}
            </aside>

            <div className="faq-list">
              {questions[current].map((q) => (
                <Item key={current + q} title={q} />
              ))}
            </div>
          </div>
        ) : (
          <p className="faq-soon">Այս բաժինը շուտով կավելացվի։</p>
        )}
      </div>
    </div>
  );
}
