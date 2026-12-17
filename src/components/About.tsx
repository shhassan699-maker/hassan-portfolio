import RevealWords from "./RevealWords";
export default function About() {
  return (
    <section
      id="about"
      className="section container about-layout"
      aria-labelledby="about-title"
      tabIndex={-1}
    >
      <div>
        <p className="eyebrow">
          <span>04</span> BEHIND THE TEST CASES
        </p>
        <h2 id="about-title">
          <RevealWords
            lines={["Curious about products.", "Careful with the details."]}
          />
        </h2>
      </div>
      <div className="about-copy">
        <p>
          I enjoy exploring products, finding the issues others miss, and
          helping teams ship software that works well for the people using it.
        </p>
        <p>
          Over the past two years, I’ve tested and helped ship more than 50
          web, Android, and iOS apps, from AI chat platforms to telemedicine.
          My goal on every release is simple: catch the bugs before your users
          do.
        </p>
        <p>
          I work closely with developers and designers, and I care about
          practical, clear defect reporting: what happened, how to reproduce it,
          and why it matters to the person using the product.
        </p>
        <div className="signature">
          <span className="signature-mark" aria-hidden="true">
            HS.
          </span>
          <span>
            Muhammad Hassan Sheikh<span>SQA Engineer · Islamabad</span>
          </span>
        </div>
      </div>
    </section>
  );
}
