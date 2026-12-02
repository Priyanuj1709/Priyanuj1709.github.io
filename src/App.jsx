import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import CaseStudy from "./pages/CaseStudy.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      {/* Every page sits inside Layout, so they all share the nav bar */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />                       {/* / */}
        <Route path="projects" element={<Projects />} />         {/* /projects */}
        <Route path="projects/:slug" element={<CaseStudy />} />  {/* /projects/evaluation-lab */}
        <Route path="about" element={<About />} />               {/* /about */}
        <Route path="contact" element={<Contact />} />           {/* /contact */}
        <Route path="*" element={<NotFound />} />                {/* anything else */}
      </Route>
    </Routes>
  );
}