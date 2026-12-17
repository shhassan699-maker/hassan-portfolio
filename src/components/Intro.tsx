// Opening title sequence: a stylised "quality run" that resolves into a double
// curtain wipe. It is decorative (aria-hidden, pointer-events: none), ends
// itself with CSS (so it also works without JavaScript), and is skipped with
// reduced motion. The inline script in layout.tsx skips it on repeat visits
// and cuts it on any input.
const checks = [
  "Mapping user journeys",
  "Exploring edge cases",
  "Checking regressions",
  "Verifying the release",
];

export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-panel">
        <div className="intro-top">
          <span className="intro-mark">
            HS<span>.</span>
          </span>
          <span>QUALITY RUN · PORTFOLIO</span>
        </div>
        <ul className="intro-log">
          {checks.map((check) => (
            <li key={check}>
              <span className="intro-check">✓</span>
              {check}
            </li>
          ))}
        </ul>
        <div className="intro-bottom">
          <span className="intro-status">All checks passed</span>
          <span className="intro-count" />
        </div>
        <span className="intro-bar" />
      </div>
    </div>
  );
}
