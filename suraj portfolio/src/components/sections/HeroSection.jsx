import { motion } from "framer-motion";
import { FaArrowRight, FaDownload, FaEnvelope } from "react-icons/fa6";
import BiotechCanvas from "../effects/BiotechCanvas";
import CountUp from "../ui/CountUp";

export default function HeroSection({ personal, stats, typedText }) {
  return (
    <section id="home" className="relative overflow-hidden pt-20">
      <div className="section-shell">
        <div className="glass-card-strong grid min-h-[42rem] gap-10 overflow-hidden p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
          <div className="absolute inset-0">
            <BiotechCanvas />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,17,29,0.94),rgba(4,17,29,0.4),rgba(4,17,29,0.78))]" />
          </div>

          <div className="relative z-10 flex flex-col justify-center">
            <span className="pill mb-5 w-fit">Biotech Research Dashboard</span>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">{personal.name}</h1>
            <p className="mt-3 text-lg text-cyanova sm:text-2xl">{personal.title}</p>
            <div className="mt-6 max-w-2xl text-lg leading-8 muted-copy">
              <span>{typedText}</span>
              <span className="typing-caret">|</span>
            </div>
            <p className="mt-6 max-w-2xl text-base leading-7 muted-copy sm:text-lg">{personal.summary}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                View Projects
                <FaArrowRight />
              </a>
              <a href={personal.resumeFile} download className="btn-secondary">
                <FaDownload />
                Download Resume
              </a>
              <a href="#contact" className="btn-secondary">
                <FaEnvelope />
                Contact
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {personal.focusAreas.map((area) => (
                <span key={area} className="rounded-full border border-cyanova/20 bg-cyanova/8 px-4 py-2 text-sm muted-copy">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.55, ease: "easeOut" }}
              className="glass-card ml-auto w-full max-w-md p-5"
            >
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3">
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="h-[24rem] w-full rounded-[1.6rem] object-cover object-[72%_24%]"
                />
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-biosignal/80">Current Focus</p>
                  <p className="mt-2 text-xl font-semibold">Translational biotech</p>
                </div>
                <div className="rounded-2xl border border-biosignal/20 bg-biosignal/10 px-4 py-2 text-sm text-biosignal">
                  Research-active
                </div>
              </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.id} className="glass-card p-5">
                  <CountUp value={stat.value} suffix={stat.suffix} className="font-display text-3xl font-bold" />
                  <p className="mt-2 text-sm uppercase tracking-[0.24em] soft-copy">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
