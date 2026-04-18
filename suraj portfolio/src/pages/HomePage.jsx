import { Helmet } from "react-helmet-async";
import Navigation from "../components/layout/Navigation";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import DashboardSection from "../components/sections/DashboardSection";
import AboutSection from "../components/sections/AboutSection";
import SkillsSection from "../components/sections/SkillsSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import InternshipSection from "../components/sections/InternshipSection";
import AchievementsSection from "../components/sections/AchievementsSection";
import ConferenceSection from "../components/sections/ConferenceSection";
import EducationSection from "../components/sections/EducationSection";
import LabNotebookSection from "../components/sections/LabNotebookSection";
import SimulatorSection from "../components/sections/SimulatorSection";
import ResumeSection from "../components/sections/ResumeSection";
import ContactSection from "../components/sections/ContactSection";
import { usePortfolioStore } from "../hooks/usePortfolioStore";
import { useTypewriter } from "../hooks/useTypewriter";
import { createPortfolioStats } from "../utils/portfolio";

export default function HomePage() {
  const { portfolio } = usePortfolioStore();
  const typedText = useTypewriter(portfolio.personal.taglines);
  const stats = createPortfolioStats(portfolio);

  return (
    <>
      <Helmet>
        <title>Suraj Rishab Kumar | Biotechnology Portfolio</title>
        <meta
          name="description"
          content="Interactive biotechnology portfolio for Suraj Rishab Kumar with research projects, skills charts, case studies, and a local admin dashboard."
        />
      </Helmet>

      <Navigation resumeFile={portfolio.personal.resumeFile} />

      <main>
        <HeroSection personal={portfolio.personal} stats={stats} typedText={typedText} />
        <DashboardSection researchDomains={portfolio.researchDomains} />
        <AboutSection about={portfolio.about} personal={portfolio.personal} />
        <SkillsSection skills={portfolio.skills} />
        <ProjectsSection projects={portfolio.projects} />
        <InternshipSection experiences={portfolio.experiences} />
        <AchievementsSection achievements={portfolio.achievements} />
        <ConferenceSection conferences={portfolio.conferences} />
        <EducationSection education={portfolio.education} />
        <LabNotebookSection notes={portfolio.notebook} />
        <SimulatorSection />
        <ResumeSection personal={portfolio.personal} />
        <ContactSection personal={portfolio.personal} />
      </main>

      <Footer />
    </>
  );
}
