import { motion } from "framer-motion";
import { FaChartLine, FaDna, FaFlask, FaMicroscope } from "react-icons/fa6";
import ResearchDomainChart from "../charts/ResearchDomainChart";
import SectionIntro from "../ui/SectionIntro";

const insightCards = [
  {
    icon: FaDna,
    title: "Research footprint",
    text: "Built around therapeutics, molecular techniques, microbiome exposure, and communication-driven research output."
  },
  {
    icon: FaMicroscope,
    title: "Lab-to-storytelling pipeline",
    text: "Pairs hands-on technique awareness with poster design, presentation skill, and scientific clarity."
  },
  {
    icon: FaFlask,
    title: "Translational bias",
    text: "Projects lean toward practical outcomes in wound healing, process scale-up thinking, and therapy communication."
  },
  {
    icon: FaChartLine,
    title: "Scalable portfolio architecture",
    text: "Data-driven site sections update automatically through LocalStorage-backed admin controls."
  }
];

export default function DashboardSection({ researchDomains }) {
  return (
    <section id="dashboard" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Portfolio Dashboard"
          title="A live overview of Suraj's scientific profile"
          description="This dashboard layer turns the portfolio into an explorable biotech system with visual insights, not just static resume content."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <ResearchDomainChart data={researchDomains} />

          <div className="grid gap-4 sm:grid-cols-2">
            {insightCards.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-card p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyanova/20 bg-cyanova/10 text-cyanova">
                    <Icon />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 muted-copy">{item.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
