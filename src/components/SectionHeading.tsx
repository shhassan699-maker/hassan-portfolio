import RevealWords from "./RevealWords";

export default function SectionHeading({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    // data-number feeds a decorative outline numeral drawn in CSS.
    <div className="section-heading" data-number={number}>
      <p className="eyebrow">
        <span>{number}</span> {label}
      </p>
      <div className="heading-row">
        <h2>
          <RevealWords lines={[title]} />
        </h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}
