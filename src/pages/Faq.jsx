import { useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import "./Faq.css";

/* ====== Տվյալներ (փոխեք ձեր իրականով) ====== */
const topTabs = [
  { icon: "help", label: "Հաճախ տրվող հարցեր" },
  { icon: "device", label: "Սարքերի կարգավորումներ" },
  { icon: "person", label: "Բաժանորդային սպասարկում" },
  { icon: "list", label: "USSD հրահանգներ և օգտակար համարներ" },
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


/* ====== Պատկերակներ ====== */
function Icon({ name }) {
  const p = { width: 54, height: 54, viewBox: "0 0 50 50", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (name === "help")
    return (<svg {...p}><circle cx="25" cy="25" r="21" /><path d="M19 20a6 6 0 1 1 9 5c-2 1.5-3 2.5-3 5" /><circle cx="25" cy="36" r="1" fill="currentColor" /></svg>);
  if (name === "device")
    return (<svg {...p}><rect x="9" y="4" width="22" height="40" rx="4" /><path d="M17 8h6" /><circle cx="20" cy="39" r="1" fill="currentColor" /><circle cx="35" cy="28" r="6" /><path d="M35 19v3M35 34v3M26 28h3M41 28h3" /></svg>);
  if (name === "person")
    return (<svg {...p}><circle cx="25" cy="15" r="9" /><path d="M8 45c0-10 7-16 17-16s17 6 17 16z" /></svg>);
  return (<svg {...p}><rect x="6" y="3" width="38" height="44" rx="4" /><path d="M12 14l3 3 5-6M26 14h12M12 26l3 3 5-6M26 26h12M12 38l3 3 5-6M26 38h12" /></svg>);
}

/* ====== Բացվող հարց ====== */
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

/* ====== Էջ ====== */
export default function Faq() {
  const { id = "1" } = useParams();
  const { pathname } = useLocation();
  // աշխատում է և՛ /faq, և՛ /help/faq հասցեների հետ
  const base = pathname.startsWith("/help") ? "/help/faq" : "/faq";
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
              <Icon name={t.icon} />
              {t.label}
            </button>
          ))}
        </div>

        <nav className="faq-crumbs" aria-label="Breadcrumb">
          <Link to="/">Գլխավոր</Link>
          <span>›</span>
          <Link to="/">Անհատներին</Link>
          <span>›</span>
          <Link to={base}>Օգնություն</Link>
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
                  to={base + "/" + c.id}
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