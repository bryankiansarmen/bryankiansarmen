import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Project from "./components/Project/Project";
import Contact from "./components/Contact/Contact";
import type { PortfolioContent } from "./content/model";

export default function App(content: PortfolioContent) {
  const { profile, skills, projects } = content;
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="sr-only">Skip to main content</a>
      <Navbar profile={profile} />
      <main id="main-content">
        <Home profile={profile} />
        <Experience {...content} />
        <Project projects={projects} />
        <About profile={profile} skills={skills} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </MotionConfig>
  );
}
