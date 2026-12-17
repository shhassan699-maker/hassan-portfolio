import type { CSSProperties } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import ResumeLink from "./ResumeLink";
import Workflow from "./Workflow";
import KineticHeadline from "./KineticHeadline";
import RollText from "./RollText";
import { profile, projects } from "@/data/portfolio";
const stats = [
  { label: "Years in QA", value: profile.experience.replace(" years", "") },
  { label: "Apps tested & shipped", value: profile.appsTested },
  { label: "Platforms: web, Android, iOS", value: "3" },
];

export default function Hero() {
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-label">
          <span className="label-line" /> MUHAMMAD HASSAN SHEIKH · SQA ENGINEER
        </p>
        <h1 id="hero-title">
          <KineticHeadline />
        </h1>
        <p className="hero-description">
          I’m Muhammad Hassan Sheikh, an SQA Engineer with{" "}
          {profile.experience} of experience testing web, mobile, APIs, and
          AI-driven products. I find the issues others miss and catch bugs
          before your users do, so every release ships with confidence.
        </p>
        <div className="hero-actions">
          <a href="#work" className="button button-primary" data-magnetic>
            <RollText>View selected work</RollText>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <ResumeLink />
        </div>
        <dl className="hero-stats">
          {stats.map(({ label, value }) => {
            const [, digits = "0", suffix = ""] =
              value.match(/^(\d+)(.*)$/) ?? [];
            return (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {/* Screen readers and no-CSS views get the real value; the
                      animated counter is decorative. */}
                  <span className="sr-only">{value}</span>
                  <span
                    className="count"
                    aria-hidden="true"
                    data-suffix={suffix}
                    style={
                      {
                        "--to": Number(digits),
                        "--chars": value.length,
                      } as CSSProperties
                    }
                  />
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="location">
          <MapPin size={14} aria-hidden="true" />
          {profile.location}
        </p>
      </div>
      <div className="hero-aside">
        <Workflow />
        <p className="aside-caption">
          <span>01 — 04</span> A considered approach, from first exploration to
          final verification.
        </p>
      </div>
      <div className="hero-bottom">
        <div className="work-preview-label">
          <span className="mini-label">SELECTED TESTING WORK</span>
          <p>Three products. Different quality challenges.</p>
        </div>
        <nav className="work-preview-links" aria-label="Jump to a featured project">
          {projects.map((project, index) => (
            <a href={`#project-${project.id}`} key={project.id}>
              <span className="mini-label">0{index + 1}</span>
              <span>{project.name}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
