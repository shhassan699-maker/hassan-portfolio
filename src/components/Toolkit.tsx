import { toolkit } from "@/data/portfolio";

// A continuously scrolling band. The second list only exists to make the loop
// seamless, so it is hidden from assistive technology. With reduced motion,
// the band becomes a static, wrapping list.
export default function Toolkit() {
  return (
    <section className="toolkit" aria-labelledby="toolkit-title">
      <div className="container toolkit-inner">
        <h2 id="toolkit-title" className="mini-label toolkit-label">
          TOOLKIT
        </h2>
        <div className="marquee" data-marquee>
          <ul className="marquee-track">
            {toolkit.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <ul className="marquee-track" aria-hidden="true">
            {toolkit.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
