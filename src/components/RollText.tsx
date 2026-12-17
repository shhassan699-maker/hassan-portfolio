import type { CSSProperties, ReactNode } from "react";

// Hover "text roll": each letter slides up in a stagger while an identical copy
// rolls in from below. Assistive technology reads the plain label only.
function Letters({ text }: { text: string }) {
  return Array.from(text).map((char, index) => (
    <span key={index} className="rc" style={{ "--i": index } as CSSProperties}>
      {char}
    </span>
  ));
}

export default function RollText({ children }: { children: ReactNode }) {
  if (typeof children !== "string") return children;
  return (
    <>
      <span className="sr-only">{children}</span>
      <span className="roll" aria-hidden="true">
        <span className="roll-a">
          <Letters text={children} />
        </span>
        <span className="roll-b">
          <Letters text={children} />
        </span>
      </span>
    </>
  );
}
