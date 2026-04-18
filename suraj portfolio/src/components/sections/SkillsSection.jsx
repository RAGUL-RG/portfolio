import { motion } from "framer-motion";
import SkillsRadarChart from "../charts/SkillsRadarChart";
import SectionIntro from "../ui/SectionIntro";

export default function SkillsSection({ skills }) {
  return (
    <section id="skills" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Skills"
          title="Interactive capability matrix"
          description="Core skills are grouped by laboratory domain and presented as both charted strengths and hover-explorable execution detail."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <SkillsRadarChart data={skills} />

          <div className="grid gap-4">
            {skills.map((skill, index) => (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
                className="glass-card group relative overflow-hidden p-5"
              >
                <div className="pointer-events-none absolute right-4 top-4 max-w-xs rounded-2xl border border-cyanova/20 bg-slate-950/90 px-4 py-3 text-sm leading-6 opacity-0 transition duration-200 group-hover:opacity-100">
                  {skill.usage}
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold">{skill.category}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.24em] soft-copy">Usage snapshot on hover</p>
                  </div>
                  <span className="text-2xl font-bold text-cyanova">{skill.score}%</span>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.score}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: index * 0.08 }}
                    className="h-full rounded-full bg-gradient-to-r from-cyanova to-biosignal"
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {skill.tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm muted-copy">
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
