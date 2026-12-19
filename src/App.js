import Navbar from "./components/Navbar";
import Introduction from "./components/Introduction";
import Projects, { allProjects, projects } from "./components/projects/Projects";
import DevelopmentRecords from "./components/records/DevelopmentRecords";
import Profile from "./components/profile/Profile";
import Footer from "./components/Footer";
import useScrollReveal from "./useScrollReveal";

export default function App() {
  useScrollReveal();
  return (
    <div id="intro">
      <Navbar />
      <main>
        <Introduction projects={projects} />
        <Projects />
        <DevelopmentRecords />
        <Profile projects={allProjects} />
      </main>
      <Footer />
    </div>
  );
}
