import Hero from "@/components/Hero";
import Toolkit from "@/components/Toolkit";
import Manifesto from "@/components/Manifesto";
import Projects from "@/components/Projects";
import QADemo from "@/components/QADemo";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { experiences, expertise, profile } from "@/data/portfolio";

// schema.org Person data helps search engines and recruiter tools identify
// the role, employer, skills, and profile links.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  sameAs: [profile.linkedin],
  worksFor: { "@type": "Organization", name: experiences[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Iqra University" },
  knowsAbout: [
    "Software Quality Assurance",
    "Manual Testing",
    "Test Automation",
    "API Testing",
    "Mobile Testing",
    ...new Set(expertise.flatMap((group) => group.tools)),
  ],
};

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Toolkit />
      <Projects />
      <Manifesto />
      <QADemo />
      <Skills />
      <Experience />
      <About />
      <Contact />
    </main>
  );
}
