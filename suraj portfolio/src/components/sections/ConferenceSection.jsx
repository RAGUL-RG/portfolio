import { motion } from "framer-motion";
import ConferenceMap from "../ui/ConferenceMap";
import SectionIntro from "../ui/SectionIntro";

export default function ConferenceSection({ conferences }) {
  return (
    <section id="conferences" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Conferences & Workshops"
          title="Learning timeline with an interactive event map"
          description="Conference participation is shown as both a chronological pathway and a geographic footprint of biotech exposure."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {conferences.map((conference, index) => (
              <motion.article
                key={conference.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-card relative overflow-hidden p-5"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-biosignal to-cyanova" />
                <div className="pl-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="pill">{conference.date}</span>
                    <span className="text-sm text-cyanova">{conference.location}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">{conference.title}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.24em] soft-copy">{conference.host}</p>
                  <p className="mt-4 leading-7 muted-copy">{conference.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <ConferenceMap items={conferences} />
        </div>
      </div>
    </section>
  );
}
