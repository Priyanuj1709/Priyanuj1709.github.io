import { Fragment } from "react";
import "./AnimatedHeading.css";

// Shows a headline word by word.
// text:      the normal words
// highlight: optional words at the end that get the orange highlighter sweep
export default function AnimatedHeading({ text, highlight = "", className = "" }) {
  const plainWords = text.split(" ");
  const highlightWords = highlight ? highlight.split(" ") : [];
  const totalWords = plainWords.length + highlightWords.length;

  // Word 0 starts at 0.25s, then each word 0.12s after the last
  const delayFor = (index) => `${0.25 + index * 0.12}s`;

  // The highlighter starts just after the last word lands
  const highlightDelay = `${0.25 + totalWords * 0.12 + 0.1}s`;

  // Turns a list of words into animated spans.
  // "offset" keeps the numbering going across both lists.
  const renderWords = (words, offset) =>
    words.map((word, i) => {
      const index = offset + i;
      const isLast = index === totalWords - 1;
      return (
        <Fragment key={index}>
          <span className="hw" style={{ animationDelay: delayFor(index) }}>{word}</span>
          {!isLast && " "}
        </Fragment>
      );
    });

  const fullText = highlight ? `${text} ${highlight}` : text;

  return (
    <h1 className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {renderWords(plainWords, 0)}
        {highlight && (
          <span className="hl" style={{ animationDelay: highlightDelay }}>
            {renderWords(highlightWords, plainWords.length)}
          </span>
        )}
      </span>
    </h1>
  );
}