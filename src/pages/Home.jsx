import Hero from "../components/Hero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import EducationCard from "../components/EducationCard.jsx";
import HowIWork from "../components/HowIWork.jsx";
import NowBuilding from "../components/NowBuilding.jsx";
import LeadershipCard from "../components/LeadershipCard.jsx";
import Toolkit from "../components/Toolkit.jsx";
import LetsTalk from "../components/LetsTalk.jsx";
import { projects } from "../data/projects.js";
import "./Home.css";

export default function Home() {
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

      <HowIWork />

      <div className="home-row">
        <NowBuilding />
        <LeadershipCard />
      </div>

      <Toolkit />
      <LetsTalk />
    </>
  );
}