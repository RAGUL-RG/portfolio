import { motion } from "framer-motion";
import SectionIntro from "../ui/SectionIntro";

export default function EducationSection({ education }) {
  return (
    <section id="education" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Education"
          title="Academic foundation"
          description="A focused biotechnology degree with steady progress, research momentum, and a growing interdisciplinary toolkit."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          className="glass-card mt-12 p-6 sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="pill">{education.duration}</span>
              <h3 className="mt-5 font-display text-3xl font-bold">{education.degree}</h3>
              <p className="mt-3 text-lg text-cyanova">{education.institution}</p>
              <p className="mt-2 muted-copy">{education.location}</p>
              <p className="mt-5 leading-8 muted-copy">{education.summary}</p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-biosignal">Current CGPA</p>
              <p className="mt-4 font-display text-5xl font-bold">{education.cgpa}</p>
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between text-sm muted-copy">
                  <span>Degree progress</span>
                  <span>{education.progress}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${education.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-cyanova to-biosignal"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
