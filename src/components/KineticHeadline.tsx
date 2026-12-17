import type { CSSProperties } from "react";

// Kinetic typography for the hero title. Assistive technology reads the plain
// sentence; the per-letter version is decorative. Letters of the accent line
// start at assorted angles ("every angle") and spring upright. Angles are fixed
// so server and client render identically.
const ANGLES = [-16, 11, -22, 7, 18, -9, 14, -19, 8, -12, 17, -6];

const lines = [
  { text: "Software quality,", accent: false },
  { text: "examined from", accent: false },
  { text: "every angle.", accent: true },
];

export default function KineticHeadline() {
  let index = 0;
  return (
    <>
      <span className="sr-only">
        {lines.map((line) => line.text).join(" ")}
      </span>
      <span className="kinetic" aria-hidden="true">
        {lines.map((line) => (
          <span
            key={line.text}
            className={`hero-line${line.accent ? " accent" : ""}`}
          >
            <span className="line-inner">
              {line.text.split(" ").map((word, wordIndex) => (
                <span key={wordIndex}>
                  {wordIndex > 0 && " "}
                  <span className="kw">
                    {Array.from(word).map((char, charIndex) => {
                      const i = index++;
                      return (
                        <span
                          key={charIndex}
                          className="ch"
                          style={
                            {
                              "--c": i,
                              "--a": `${ANGLES[i % ANGLES.length]}deg`,
                            } as CSSProperties
                          }
                        >
                          {char}
                        </span>
                      );
                    })}
                  </span>
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
