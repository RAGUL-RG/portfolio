import { motion } from "framer-motion";
import { FaAward, FaChartLine, FaLaptopCode } from "react-icons/fa6";
import CountUp from "../ui/CountUp";
import SectionIntro from "../ui/SectionIntro";

const iconMap = {
  award: FaAward,
  analytics: FaChartLine,
  software: FaLaptopCode
};

export default function AchievementsSection({ achievements }) {
  return (
    <section id="achievements" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Achievements"
          title="Recognition and skill-building milestones"
          description="Numbers animate into view to emphasize awards, certifications, and training outcomes that already shape Suraj's academic profile."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || FaAward;

            return (
              <motion.article
                key={achievement.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: index * 0.08 }}
                className="glass-card p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-biosignal/20 bg-biosignal/10 text-biosignal">
                  <Icon />
                </div>
                <div className="mt-5">
                  <CountUp value={achievement.value} suffix={achievement.suffix} className="font-display text-4xl font-bold" />
                  <h3 className="mt-3 font-display text-xl font-bold">{achievement.title}</h3>
                  <p className="mt-4 leading-7 muted-copy">{achievement.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
