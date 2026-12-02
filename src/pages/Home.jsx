import Hero from "../components/Hero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import EducationCard from "../components/EducationCard.jsx";
import { projects } from "../data/projects.js";
import "./Home.css";

export default function Home() {
  // Pick each project by its slug, so the order in projects.js doesn't matter
  const find = (slug) => projects.find((p) => p.slug === slug);

  return (
    <>
      <Hero />

      <div className="home-grid">
        <ProjectCard project={find("evaluation-lab")} className="area-eval" />
        <ProjectCard project={find("order-tracking-assistant")} className="area-orders" />
        <ProjectCard project={find("bottleneck-simulator")} className="area-sim" />
        <EducationCard className="area-edu" />
      </div>
    </>
  );
}