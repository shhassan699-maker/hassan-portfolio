import type { CSSProperties } from "react";

// A dark "stage" section. As it scrolls through the viewport, each word lights
// up in turn (scroll-scrubbed with a CSS view timeline). Unlit words still meet
// the 3:1 large-text contrast minimum; where scroll timelines are unsupported,
// the text is simply lit. *Starred* words light up in the accent colour.
const statement =
  "Users never read the release notes. They just *feel* whether it works. I test the paths they take, the *edge* *cases* they stumble into, and the *details* nobody asked about.";

export default function Manifesto() {
  const words = statement.split(" ");
  return (
    <section className="manifesto" aria-labelledby="manifesto-label">
      <div className="container manifesto-inner">
        <p className="eyebrow manifesto-eyebrow" id="manifesto-label">
          <span>—</span> HOW I THINK ABOUT QUALITY
        </p>
        <p
          className="manifesto-text"
          style={{ "--n": words.length } as CSSProperties}
        >
          {words.map((raw, index) => {
            const key = raw.startsWith("*");
            const word = raw.replaceAll("*", "");
            return (
              <span key={index}>
                {index > 0 && " "}
                <span
                  className={`scrub${key ? " scrub-key" : ""}`}
                  style={{ "--w": index } as CSSProperties}
                >
                  {word}
                </span>
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
