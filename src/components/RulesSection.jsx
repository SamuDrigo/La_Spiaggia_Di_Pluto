import { BEACH_RULES } from "../data/rules";

function renderFormattedText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="rule-highlight">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function RulesSection() {
  return (
    <section id={BEACH_RULES.id} className="rules-section">
      <div className="rules-section__container">
        <div className="rules-section__header">
          <div className="rules-section__content">
            <span className="rules-section__eyebrow">{BEACH_RULES.eyebrow}</span>
          </div>
            <h2 className="rules-section__title">{BEACH_RULES.title}</h2>
          {BEACH_RULES.intro.map((paragraph) => (
            <p key={paragraph} className="rules-section__intro">
              {paragraph}
            </p>
          ))}
        </div>

        <ol className="rules-list">
          {BEACH_RULES.articles.map((article) => (
            <li key={article.number} className="rule-item">
              <div className="rule-item__badge">{article.number}</div>
              <div className="rule-item__content">
                <h3 className="rule-item__title">{article.title}</h3>
                <p className="rule-item__text">
                  {renderFormattedText(article.text)}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="rules-tips" aria-label={BEACH_RULES.tips.title}>
          <h3 className="rules-tips__title">{BEACH_RULES.tips.title}</h3>
          <ul className="rules-tips__list">
            {BEACH_RULES.tips.items.map((tip) => (
              <li key={tip} className="rules-tips__item">
                {renderFormattedText(tip)}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}