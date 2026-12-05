import { useState } from "react";
import { faq, faqTitle } from "./data/faq";
import { IconChevron } from "./Icons";
import "./Faq.css";

// One collapsible question.
function Item({ item, open, onToggle }) {
  return (
    <div className={`roam-faq__item ${open ? "is-open" : ""}`}>
      <h3>
        <button
          type="button"
          className="roam-faq__q"
          id={`roam-q-${item.id}`}
          aria-expanded={open}
          aria-controls={`roam-a-${item.id}`}
          onClick={onToggle}
        >
          <span>{item.question}</span>
          <IconChevron />
        </button>
      </h3>
      <div
        className="roam-faq__a"
        id={`roam-a-${item.id}`}
        role="region"
        aria-labelledby={`roam-q-${item.id}`}
      >
        <div className="roam-faq__inner">
          <p className="roam-faq__lead">{item.lead}</p>

          {item.blocks.map((block) => (
            <div className="roam-faq__block" key={block.title}>
              <h4>{block.title}</h4>
              {block.text && <p>{block.text}</p>}
              {block.items && (
                <ul>
                  {block.items.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
              {block.after && <p>{block.after}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openId, setOpenId] = useState(faq[0].id);

  return (
    <section
      className="roam-section roam-section--soft roam-faq"
      id="faq"
      aria-labelledby="roam-faq-title"
    >
      <div className="roam-wrap">
        <h2 className="roam-title" id="roam-faq-title">
          {faqTitle}
        </h2>

        <div className="roam-faq__list">
          {faq.map((item) => (
            <Item
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
