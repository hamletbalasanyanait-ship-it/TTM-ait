import { useState } from "react";
import "./TeamTV.css";

/* ====== Տվյալներ (փոխեք ձեր իրականով) ====== */
const features = [
  { title: "Catch-Up մինչև 7 օր", text: "Ընտրեք հաղորդումը և դիտեք այն Ձեզ հարմար ժամանակ։" },
  { title: "Զարմանալի տեսադարան", text: "Ֆիլմերի, մուլտֆիլմերի և սերիալների մեծ ընտրանի։" },
];

const steps = [
  { text: "Ներբեռնի՛ր TeamTV հավելվածը", button: "Ներբեռնել" },
  { text: "Գրանցվի՛ր հավելվածում՝ հավաքելով", code: "*818#" },
  { text: "Դիտի՛ր բազմաթիվ ֆիլմեր և ալիքներ" },
];

const appBullets = [
  "Ներբեռնիր և գրանցվիր TeamTV հավելվածում",
  "Բաժանորդագրվիր հետևյալ սակագնային փաթեթներից որևէ մեկին՝ teamTV Ստարտ, teamTV Ընտանեկան, teamTV Սպորտ",
  "Վայելիր բազմաթիվ ալիքներ TeamTV-ով",
];

const newBullets = [
  "Թարմացված դիզայն",
  "Ալիքների ցանկ ըստ ժանրերի և միաժամանակ 2 ալիք դիտելու հնարավորություն",
  "Նախընտրած ֆիլմերի ցանկ ստեղծելու հնարավորություն",
  "Օրագրեր փնտրելու հնարավորություն",
  "Սարքերի կառավարում",
];

const tariffTabs = ["Բջջային", "Բջջային և Smart TV"];
const tariffs = {
  "Բջջային": ["teamTV Ստարտ", "teamTV Ընտանեկան", "teamTV Սպորտ"],
  "Բջջային և Smart TV": ["teamTV Ստարտ", "teamTV Ընտանեկան", "teamTV Սպորտ"],
};

const channelTabs = ["Տան համար", "Բջջային"];
const channelPacks = ["80 ալիք", "120 ալիք", "150 ալիք", "200 ալիք"];
const channels = [
  "1. Առաջին Ալիք", "2. Առաջինի լր. ալիք", "4. Արմենիա TV", "5. Շանթ",
  "6. ATV", "7. Fast Sports", "8. Կենտրոն", "9. Free News",
  "11. Բուն TV", "12. Նոր Հայաստան", "13. Հինգերորդ Ալիք", "14. 21 TV",
  "31. Հ2", "33. ABN", "39. Россия 24", "40. CTC International",
  "41. НТВ Мир", "44. 5 канал", "48. Рен ТВ", "50. ТВ-3",
  "174. Deutsche Welle", "175. France 24", "177. DW Russian", "187. CGTN HD",
];

const faq = [
  "Ալիքների ցանկը կարո՞ղ է փոփոխվել",
  "Ինչպե՞ս սկսել օգտվել նոր հեռուստատեսությունից։",
  "Ինչպե՞ս կարող եմ վերականգնել գաղտնաբառս",
  "Որտեղ կարող եմ տեսնել հավելյալ ալիքների գնացուցակը",
  "Որտեղ կարող եմ ծանոթանալ ալիքների ցանկին",
  "Որտեղի՞ց է հասանելի ծառայությունը",
];

/* ====== Օգնող կոմպոնենտներ ====== */
function Tabs({ items, value, onChange }) {
  return (
    <div className="tv-tabs" role="tablist">
      {items.map((t) => (
        <button
          key={t}
          role="tab"
          aria-selected={t === value}
          className={t === value ? "on" : ""}
          onClick={() => onChange(t)}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function Acc({ title, children, open: startOpen = false, center = false }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <div className={"tv-acc" + (open ? " open" : "")}>
      <button
        className={"tv-acc-head" + (center ? " center" : "")}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{title}</span>
        <i aria-hidden="true" />
      </button>
      {open && <div className="tv-acc-body">{children}</div>}
    </div>
  );
}

function StoreBadges() {
  return (
    <div className="tv-stores">
      <a href="#" className="tv-store"><small>Download on the</small>App Store</a>
      <a href="#" className="tv-store"><small>GET IT ON</small>Google Play</a>
    </div>
  );
}

/* ====== Էջ ====== */
export default function TeamTV() {
  const [tariffTab, setTariffTab] = useState(tariffTabs[0]);
  const [channelTab, setChannelTab] = useState(channelTabs[0]);

  return (
    <div className="tv">
      {/* 1. Hero */}
      <section className="tv-hero">
        <div className="tv-wrap">
          <h1 className="tv-big" aria-label="Team TV">
            <span className="r">Team</span>
            <span className="t">TV</span>
          </h1>
          <div className="tv-hero-row">
            <ul className="tv-feat">
              {features.map((f) => (
                <li key={f.title}>
                  <span className="tv-ico" aria-hidden="true" />
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="tv-screen" aria-hidden="true"><span>46</span></div>
          </div>
        </div>
      </section>

      {/* 2. Շարժական կապ */}
      <section className="tv-sec">
        <div className="tv-wrap">
          <h2 className="tv-h tv-light">Դիտիր TV նաև շարժական կապով</h2>
          <div className="tv-split">
            <div>
              <p className="tv-lead">Ներբեռնիր և փորձիր նոր teamTV</p>
              <div className="tv-app">
                <div className="tv-appicon">team<b>TV</b></div>
                <div className="tv-app-col">
                  <a href="#" className="tv-store"><small>Download on the</small>App Store</a>
                  <div className="tv-stars">★★★★☆ <em>3.8</em></div>
                  <a href="#" className="tv-store"><small>GET IT ON</small>Google Play</a>
                  <div className="tv-stars">★★★★☆ <em>3.7</em></div>
                </div>
              </div>
            </div>
            <div className="tv-phones" aria-hidden="true">
              <div className="tv-phone" /><div className="tv-phone" /><div className="tv-phone" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Ինչպե՞ս գրանցվել */}
      <section className="tv-sec">
        <div className="tv-wrap">
          <h2 className="tv-h">Ինչպե՞ս գրանցվել հավելվածում</h2>
          <div className="tv-steps">
            {steps.map((s, i) => (
              <div className="tv-step" key={i}>
                <div className="tv-step-ico" aria-hidden="true">{i === 0 ? "teamTV" : i === 1 ? "👤" : "▶"}</div>
                <p>
                  {i + 1}. {s.text} {s.code && <u>{s.code}</u>}
                </p>
                {s.button && <a href="#" className="tv-pill">{s.button}</a>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Հասանելի է բոլորին */}
      <section className="tv-dark">
        <div className="tv-wrap tv-split">
          <div className="tv-banner">
            <div className="tv-banner-logo">team<b>TV</b></div>
            <p>ԱՅԺՄ ՀԱՍԱՆԵԼԻ Է ԲՈԼՈՐԻՆ</p>
            <div className="tv-qr" aria-hidden="true" />
            <StoreBadges />
          </div>
          <div>
            <h2 className="tv-h left">TeamTV-ն հասանելի է բոլորին</h2>
            <ul className="tv-list">
              {appBullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Սակագնային փաթեթներ */}
      <section className="tv-sec">
        <div className="tv-wrap tv-mid">
          <h2 className="tv-h">Սակագնային փաթեթներ</h2>
          <Tabs items={tariffTabs} value={tariffTab} onChange={setTariffTab} />
          {tariffs[tariffTab].map((name) => (
            <Acc key={tariffTab + name} title={name} center>
              <p>Փաթեթի նկարագրությունը և գինը՝ — դր./ամիս</p>
            </Acc>
          ))}
        </div>
      </section>

      {/* 6. Նոր ինտերֆեյս */}
      <section className="tv-dark">
        <div className="tv-wrap tv-split">
          <div className="tv-video" aria-label="Տեսանյութ">
            <div className="tv-video-title">teamTV ինտերֆեյս</div>
            <button className="tv-play" aria-label="Նվագարկել" />
          </div>
          <div>
            <h2 className="tv-h left">Նոր TeamTV ինտերֆեյս</h2>
            <ul className="tv-list">
              {newBullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Հեռուստաալիքների փաթեթներ */}
      <section className="tv-sec">
        <div className="tv-wrap tv-mid">
          <h2 className="tv-h">Հեռուստաալիքների փաթեթներ</h2>
          <Tabs items={channelTabs} value={channelTab} onChange={setChannelTab} />
          {channelPacks.map((p, i) => (
            <Acc key={channelTab + p} title={p} center open={i === 0}>
              <ul className="tv-channels">
                {channels.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Acc>
          ))}
        </div>
      </section>

      {/* 8. Թողնել հայտ */}
      <section className="tv-dark tv-center">
        <div className="tv-wrap">
          <h2 className="tv-h">Թողնել հայտ</h2>
          <p className="tv-lead light">
            Ստուգի՛ր տան ինտերնետի մաքսիմալ արագությունը քո հասցեում՝
            թողնելով օնլայն հայտ։
          </p>
          <a href="#" className="tv-pill white">Ուղարկել</a>
        </div>
      </section>

      {/* 9. Օգտակար տեղեկատվություն */}
      <section className="tv-sec tv-faq">
        <div className="tv-wrap">
          <h2 className="tv-h">Օգտակար տեղեկատվություն</h2>
          <div className="tv-faq-grid">
            {faq.map((q) => (
              <Acc key={q} title={q}>
                <p>Այստեղ գրեք պատասխանը։</p>
              </Acc>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
