import AnimatedHeading from "../components/AnimatedHeading.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import Timeline from "../components/Timeline.jsx";
import LetsTalk from "../components/LetsTalk.jsx";
import {
  facts, education, leadership, skillGroups, techJobs, otherJobs, languages,
} from "../data/about.js";
import "./About.css";

export default function About() {
  return (
    <>
      <title>About | Priyanuj Prasenjit Choudhury</title>

      <section className="card about-hero">
        <span className="section-label">About me</span>
        <AnimatedHeading
          text="An AI graduate who likes making technology"
          highlight="useful for real teams."
          className="about-title"
        />
        <p className="about-intro">
                    I'm <strong className="about-name">Priyanuj Prasenjit Choudhury</strong>, an MSc
          Artificial Intelligence graduate from the University of York, with hands-on experience in machine learning, generative AI and model evaluation. I like weighing
          technical performance against cost and business needs to recommend what's actually worth
          deploying. Before my MSc, I built software for smart home and IoT products as an intern at
          Reliance Jio.
        </p>
      </section>

      <section className="facts-bar">
        {facts.map((f) => (
          <div key={f.label} className="fact">
            <span className="fact-label">{f.label}</span>
            <span className="fact-value">{f.value}</span>
          </div>
        ))}
      </section>

      <div className="about-pair">
        <section className="card about-block">
          <SectionHeading>Education</SectionHeading>
          {education.map((e) => (
            <div key={e.degree} className="about-entry">
              <h3 className="about-entry-title">{e.degree}</h3>
              <span className="about-entry-place">{e.place}</span>
              {e.note && <span className="about-entry-note">{e.note}</span>}
              {e.badge && <span className="about-badge">{e.badge}</span>}
            </div>
          ))}
        </section>

        <section className="card about-block">
          <SectionHeading>Leadership &amp; volunteering</SectionHeading>
          {leadership.map((l) => (
            <div key={l.role} className="about-entry">
              <h3 className="about-entry-title">{l.role}</h3>
              <span className="about-entry-place">{l.place}</span>
              <p className="about-entry-desc">{l.desc}</p>
            </div>
          ))}
        </section>
      </div>

      <section className="card about-block">
        <SectionHeading>Skills</SectionHeading>
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div key={group.name} className="skill-group">
              <h3 className="skill-group-name"><span className="dot" />{group.name}</h3>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item} className="skill">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="card about-block">
        <SectionHeading>Tech experience</SectionHeading>
        <Timeline jobs={techJobs} variant="main" />
      </section>

      <section className="about-block other-work">
        <SectionHeading>Other work experience</SectionHeading>
        <p className="other-work-intro">
          Part-time roles alongside my studies, job search and AI upskilling, where I learned to lead
          teams and communicate under pressure.
        </p>
        <Timeline jobs={otherJobs} variant="quiet" />
      </section>

      <div className="about-pair">
        <section className="card about-block">
          <SectionHeading>Languages</SectionHeading>
          <ul className="skill-list">
            {languages.map((lang) => (
              <li key={lang} className="skill skill-large">{lang}</li>
            ))}
          </ul>
        </section>

        <section className="beyond">
          <span className="beyond-label">Beyond work</span>
          <p className="beyond-title">Piano, guitar and the occasional song.</p>
          <p className="beyond-text">I also taught one-to-one online music lessons for nearly two years.</p>
        </section>
      </div>

      <LetsTalk />
    </>
  );
}