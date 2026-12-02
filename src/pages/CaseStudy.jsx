import { useParams } from "react-router";

export default function CaseStudy() {
  // useParams reads the :slug part of the address, e.g. "evaluation-lab"
  const { slug } = useParams();
  return <h1>Case study: {slug}</h1>;
}