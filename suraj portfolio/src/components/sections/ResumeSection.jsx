import { FaDownload } from "react-icons/fa6";
import DocumentViewer from "../ui/DocumentViewer";
import SectionIntro from "../ui/SectionIntro";

export default function ResumeSection({ personal }) {
  return (
    <section id="resume" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Resume"
          title="Resume access with embedded viewer"
          description="The resume is embedded directly into the portfolio so visitors can scan credentials without leaving the experience."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
          <div className="glass-card p-6 sm:p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-biosignal/80">Quick facts</p>
            <h3 className="mt-3 font-display text-3xl font-bold">{personal.name}</h3>
            <p className="mt-2 text-lg text-cyanova">{personal.title}</p>
            <p className="mt-5 leading-8 muted-copy">{personal.summary}</p>
            <div className="mt-6 space-y-3 text-sm muted-copy">
              <p>Email: {personal.email}</p>
              <p>Phone: {personal.phone}</p>
              <p>Location: {personal.location}</p>
            </div>
            <a href={personal.resumeFile} download className="btn-primary mt-8">
              <FaDownload />
              Download Resume
            </a>
          </div>

          <div className="glass-card p-4 sm:p-6">
            <DocumentViewer src={personal.resumeFile} alt="Suraj resume" className="max-h-[50rem] object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
