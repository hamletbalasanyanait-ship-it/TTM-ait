import { useState } from "react";
import "./Koreez.css";

// Nkarnery petq e dnel public/koreez/ papkayum (chi import-i, ayspisov error chi lini)
const heroImg = "/koreez/hero.png";
const whatImg = "/koreez/what-is-koreez.png";
const benefitsImg = "/koreez/benefits.png";
const safeImg = "/koreez/safe-learning.png";

const BENEFITS = [
  "Սովորի՛ր քո դասերը՝ ազգային ուսումնական ծրագրի հիման վրա:",
  "Խաղա՛ ու հավաքի՛ր միավորներ:",
  "Մրցի՛ր ընկերներիդ հետ և դարձի՛ր լավագույնը :",
];

// TODO: lracreq patasxannery
const FAQ = [
  { q: "Ակտիվացում և Ապաակտիվացում", a: "..." },
  { q: "Բաժանորդագրության արժեք", a: "..." },
  { q: "Ո՞ւմ է հասանելի:", a: "..." },
  { q: "Ինչպե՞ս սկսել օգտագործել Koreez-ը:", a: "..." },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`koreez-faq__item${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="koreez-faq__question"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{q}</span>
        <i className="koreez-faq__arrow" aria-hidden="true" />
      </button>
      {open && <div className="koreez-faq__answer">{a}</div>}
    </div>
  );
}

export default function Koreez() {
  return (
    <main className="koreez">
      {/* Hero */}
      <section className="koreez-hero">
        <div className="koreez-container koreez-hero__inner">
          <div className="koreez-hero__card">
            <h1>Koreez</h1>
            <p>
              Սովորի՛ր խաղալով, Մրցի՛ր ընկերներիդ հետ, Հաղթի՛ր գիտելիքով
            </p>
            {/* TODO: poxarineq real hasceov */}
            <a href="#koreez-what" className="koreez-btn">
              Ավելին
            </a>
          </div>
          <img className="koreez-hero__img" src={heroImg} alt="Koreez" />
        </div>
      </section>

      {/* Ինչ է Koreez-ը */}
      <section id="koreez-what" className="koreez-block">
        <div className="koreez-container koreez-block__inner">
          <img src={whatImg} alt="" />
          <div className="koreez-block__text">
            <h2>Ի՞նչ է Koreez-ը:</h2>
            <p>
              Koreez-ում դու կարող ես անցնել քո ամբողջ դպրոցական ծրագիրը խաղի և
              մրցակցության միջոցով:
            </p>
          </div>
        </div>
      </section>

      {/* Առավելություններ */}
      <section className="koreez-block koreez-block--reverse">
        <div className="koreez-container koreez-block__inner">
          <div className="koreez-block__text">
            <h2>Koreez-ի առավելությունները</h2>
            <ul>
              {BENEFITS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <img src={benefitsImg} alt="" />
        </div>
      </section>

      {/* Անվտանգ ուսուցում */}
      <section className="koreez-block">
        <div className="koreez-container koreez-block__inner">
          <img src={safeImg} alt="" />
          <div className="koreez-block__text">
            <h2>Անվտանգ և հետաքրքիր ուսուցում</h2>
            <p>
              Koreez-ը դարձնում է կրթական գործընթացն ավելի հետաքրքիր՝
              ծնողներին տալով վստահություն, որ կրթական բովանդակությունն
              անվտանգ է և որակյալ:
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="koreez-faq">
        <div className="koreez-container">
          <h2 className="koreez-faq__title">Հաճախ տրվող հարցեր</h2>
          <div className="koreez-faq__grid">
            <div className="koreez-faq__col">
              <FaqItem {...FAQ[0]} />
              <FaqItem {...FAQ[1]} />
            </div>
            <div className="koreez-faq__col">
              <FaqItem {...FAQ[2]} />
              <FaqItem {...FAQ[3]} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}