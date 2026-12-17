import { Fragment, type CSSProperties } from "react";

// Splits heading text into masked words that rise in sequence once their
// section enters the viewport (see .section-entered in motion.css). The words
// remain ordinary text separated by spaces, so the accessible name and copy /
// paste are unchanged; without JavaScript or with reduced motion they are
// simply static.
export default function RevealWords({ lines }: { lines: string[] }) {
  let index = 0;
  return lines.map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {lineIndex > 0 && <br />}
      {line.split(" ").map((word, wordIndex) => (
        <Fragment key={wordIndex}>
          {wordIndex > 0 && " "}
          <span className="word" style={{ "--word": index++ } as CSSProperties}>
            <span>{word}</span>
          </span>
        </Fragment>
      ))}
    </Fragment>
  ));
}
