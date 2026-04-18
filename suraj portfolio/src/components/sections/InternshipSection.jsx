import { motion } from "framer-motion";
import ProcessFlowDiagram from "../ui/ProcessFlowDiagram";
import SectionIntro from "../ui/SectionIntro";

export default function InternshipSection({ experiences }) {
  const internship = experiences.find((item) => item.organization === "NLC India Limited") || experiences[0];
  const supportingExperiences = experiences.filter((item) => item.id !== internship.id);

  return (
    <section id="internship" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Internship"
          title="Industrial biotechnology case study"
          description="Suraj's NLC India experience is presented as a systems case study to highlight how academic biotechnology ideas translate inside process-driven environments."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[1fr_0.95fr]">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="glass-card p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="pill">{internship.period}</span>
              <span className="rounded-full border border-biosignal/20 bg-biosignal/10 px-3 py-1 text-sm text-biosignal">
                {internship.organization}
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-bold">{internship.title}</h3>
            <p className="mt-4 leading-8 muted-copy">{internship.summary}</p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-cyanova/80">Responsibilities</p>
                <ul className="mt-4 space-y-3">
                  {internship.responsibilities.map((item) => (
                    <li key={item} className="text-sm leading-7 muted-copy">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-biosignal/80">Impact</p>
                <p className="mt-4 text-sm leading-7 muted-copy">{internship.impact}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {internship.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs muted-copy">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          <ProcessFlowDiagram />
        </div>

        {supportingExperiences.length ? (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {supportingExperiences.map((experience) => (
              <article key={experience.id} className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.24em] soft-copy">{experience.period}</p>
                <h3 className="mt-3 font-display text-xl font-bold">{experience.title}</h3>
                <p className="mt-2 text-sm text-cyanova">{experience.organization}</p>
                <p className="mt-4 leading-7 muted-copy">{experience.summary}</p>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
