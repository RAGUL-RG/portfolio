import { motion } from "framer-motion";
import SectionIntro from "../ui/SectionIntro";

export default function AboutSection({ about, personal }) {
  return (
    <section id="about" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="About"
          title="A biotechnology learner building toward translational impact"
          description="Suraj's profile combines experimental awareness, industrial curiosity, and the ability to communicate biotech ideas with clarity and energy."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="glass-card p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl font-bold">Professional summary</h3>
            <p className="mt-4 leading-8 muted-copy">{about.bio}</p>

            <div className="mt-8 rounded-[2rem] border border-biosignal/20 bg-biosignal/10 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-biosignal">Career goal</p>
              <p className="mt-3 leading-8">{personal.careerGoal}</p>
            </div>
          </motion.article>

          <div className="space-y-4">
            {about.timeline.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
                className="glass-card relative overflow-hidden p-5 sm:p-6"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyanova via-biosignal to-transparent" />
                <div className="pl-4">
                  <span className="pill">{item.date}</span>
                  <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 muted-copy">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
