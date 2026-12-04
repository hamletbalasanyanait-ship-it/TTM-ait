
import { useState } from "react";
import "./mobibattle.css";

const games = [
  {
    number: "01",
    icon: "🎮",
    title: "Casual Games",
    text: "Խաղա և հասիր առաջատարների աղյուսակի առաջին հորիզոնականին։ Մրցիր մյուս խաղացողների հետ և հավաքիր միավորներ։",
  },
  {
    number: "02",
    icon: "🕹️",
    title: "Single Player Games",
    text: "Խաղա ցանկացած ժամանակ և ցանկացած վայրում։ Այս խաղերը նախատեսված են մեկ խաղացողի համար։",
  },
  {
    number: "03",
    icon: "🏆",
    title: "Battle Arena",
    text: "Մասնակցիր կիբերսպորտային խաղերին, մրցիր այլ խաղացողների հետ և բարձրացիր վարկանիշային աղյուսակում։",
  },
];

const prizes = [
  "📱 Սմարթֆոններ",
  "⌚ Սմարթ ժամացույցներ",
  "🎧 Անլար ականջակալներ",
  "🔋 Power Bank-եր",
];

const faq = [
  {
    question: "Ինչպե՞ս ակտիվացնել MobiBattle-ը",
    answer:
      "Բացիր MobiBattle պորտալը հեռախոսիդ բրաուզերում կամ My Team հավելվածի «Խաղեր» բաժնում։ Ընտրիր օրական կամ շաբաթական բաժանորդագրության տեսակը։",
  },
  {
    question: "Ինչպե՞ս ապաակտիվացնել ծառայությունը",
    answer:
      "Ծառայությունն անջատելու համար կարող ես օգտվել MobiBattle պորտալի բաժանորդագրության կարգավորումներից կամ My Team հավելվածից։",
  },
  {
    question: "Որքա՞ն է ծառայության արժեքը",
    answer:
      "Օրական բաժանորդագրության արժեքը 50 դրամ է, իսկ շաբաթականինը՝ 250 դրամ։ Գործում է ավտոմատ երկարաձգում։",
  },
  {
    question: "Ի՞նչ մրցանակներ կարելի է ստանալ",
    answer:
      "Առաջատար խաղացողները կարող են ստանալ սմարթֆոններ, ականջակալներ, մարտկոցներ և տարբեր աքսեսուարներ։",
  },
  {
    question: "Ի՞նչ խաղերի տեսակներ կան",
    answer:
      "MobiBattle-ում կան երեք հիմնական խաղատեսակներ՝ Casual Games, Single Player Games և Battle Arena։",
  },
  {
    question: "Պե՞տք է խաղերը ներբեռնել",
    answer:
      "Ոչ։ MobiBattle-ը հասանելի է պորտալի միջոցով, և խաղալու համար անհրաժեշտ չէ առանձին խաղեր ներբեռնել։",
  },
];

function MobiBattle() {
  const [openFaq, setOpenFaq] = useState(null);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="mobibattle">

      {/* HERO */}

      <section className="mb-hero">
        <div className="mb-hero-overlay"></div>
        <div className="mb-light mb-light-one"></div>
        <div className="mb-light mb-light-two"></div>

        <div className="mb-container mb-hero-inner">

          <div className="mb-hero-card">
            <span className="mb-eyebrow">
              TEAM ENTERTAINMENT
            </span>

            <h1>MobiBattle</h1>

            <p>
              Միացի՛ր, Զվարճացի՛ր, Հաղթի՛ր
            </p>

            <button
              className="mb-button"
              onClick={() => scrollTo("mb-games")}
            >
              Մանրամասն
            </button>
          </div>

          <div className="mb-hero-picture">
            <div className="mb-phone-art">
              <div className="mb-phone-top"></div>
              <span>🏆</span>
              <h2>MobiBattle</h2>
              <div className="mb-phone-games">
                🎮 🏅 🎯
              </div>
              <p>PLAY & WIN</p>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT */}

      <section className="mb-about" id="mb-about">
        <div className="mb-container mb-columns">

          <div className="mb-about-image">
            <div className="mb-about-art">
              <span className="mb-question">?</span>
              <div className="mb-about-phone">
                <div className="mb-phone-top"></div>
                <span>🎮</span>
                <h3>MobiBattle</h3>
                <div className="mb-app-icons">
                  <span>🎯</span>
                  <span>🏆</span>
                  <span>🎮</span>
                  <span>⭐</span>
                </div>
              </div>
              <span className="mb-game-ball">🎮</span>
            </div>
          </div>

          <div className="mb-about-text">
            <span className="mb-eyebrow">
              ԲԱՑԱՀԱՅՏԻՐ ԽԱՂԵՐԻ ԱՇԽԱՐՀԸ
            </span>

            <h2>Ի՞նչ է MobiBattle-ը</h2>

            <p>
              MobiBattle-ը մոբայլ զվարճալի խաղերի հարթակ է։
              Ոչինչ մի ներբեռնիր հեռախոսիդ մեջ, պարզապես
              մուտք գործիր կայք և մրցիր իրական խաղացողների հետ։
            </p>

            <button
              className="mb-outline-button"
              onClick={() => scrollTo("mb-games")}
            >
              Բացահայտել խաղերը
              <span>→</span>
            </button>
          </div>

        </div>
      </section>

      {/* GAMES */}

      <section className="mb-games" id="mb-games">
        <div className="mb-container mb-columns mb-games-layout">

          <div className="mb-games-text">
            <span className="mb-eyebrow">
              ԸՆՏՐԻՐ ՔՈ ԽԱՂԸ
            </span>

            <h2>Խաղեր</h2>

            <div className="mb-game-list">
              {games.map((game) => (
                <article
                  className="mb-game-item"
                  key={game.number}
                >
                  <div className="mb-game-icon">
                    {game.icon}
                  </div>

                  <div>
                    <span className="mb-game-number">
                      {game.number}
                    </span>

                    <h3>{game.title}</h3>

                    <p>{game.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mb-games-image">
            <div className="mb-games-art">
              <span>🎮</span>
              <span>🏆</span>
              <span>🎯</span>
              <div className="mb-games-art-title">
                <h2>GAME ON!</h2>
                <p>Միացի՛ր խաղին</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PRIZES */}

      <section className="mb-prizes" id="mb-prizes">
        <div className="mb-container mb-columns">

          <div className="mb-prizes-text">
            <span className="mb-eyebrow">
              ԽԱՂԱ ԵՎ ՀԱՂԹԻՐ
            </span>

            <h2>Մրցանակներ</h2>

            <p>
              Հայտնվի՛ր առաջատարների աղյուսակում,
              որտեղ լավագույն խաղացողները պարգևատրվում
              են տարբեր մրցանակներով։
            </p>

            <div className="mb-prize-tags">
              {prizes.map((prize) => (
                <span key={prize}>{prize}</span>
              ))}
            </div>
          </div>

          <div className="mb-prizes-image">
            <div className="mb-prizes-art">
              <div className="mb-prize-circle">
                🏆
              </div>

              <div className="mb-prize-items">
                <span>📱</span>
                <span>⌚</span>
                <span>🎧</span>
                <span>🔋</span>
              </div>

              <h2>WIN BIG!</h2>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}

      <section className="mb-faq" id="mb-faq">
        <div className="mb-container">

          <div className="mb-faq-heading">
            <span className="mb-eyebrow">
              ՕԳՏԱԿԱՐ ՏԵՂԵԿՈՒԹՅՈՒՆ
            </span>

            <h2>Հաճախ տրվող հարցեր</h2>

            <p>
              Այստեղ կարող ես գտնել MobiBattle-ի մասին
              ամենակարևոր տեղեկությունները։
            </p>
          </div>

          <div className="mb-faq-columns">

            {faq.map((item, index) => (
              <div
                className={`mb-faq-item ${
                  openFaq === index ? "mb-faq-active" : ""
                }`}
                key={index}
              >

                <button
                  className="mb-faq-question"
                  onClick={() =>
                    setOpenFaq(
                      openFaq === index ? null : index
                    )
                  }
                  aria-expanded={openFaq === index}
                >
                  <span>{item.question}</span>

                  <span className="mb-faq-arrow">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="mb-faq-answer">
                    {item.answer}
                  </div>
                )}

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* BOTTOM */}

      <section className="mb-bottom">
        <div className="mb-container mb-bottom-content">

          <div>
            <span className="mb-eyebrow">
              MOBIBATTLE
            </span>

            <h2>
              Պատրա՞ստ ես նոր մարտահրավերների։
            </h2>

            <p>
              Բացահայտիր խաղերի աշխարհը Team-ի հետ։
            </p>

            <button
              className="mb-button"
              onClick={() => scrollTo("mb-about")}
            >
              Բացահայտել
            </button>
          </div>

          <div className="mb-bottom-logo">
            <span>MB</span>
          </div>

        </div>
      </section>

    </main>
  );
}

export default MobiBattle;
