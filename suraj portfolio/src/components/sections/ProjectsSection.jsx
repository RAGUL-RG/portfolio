import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import DocumentViewer from "../ui/DocumentViewer";
import Modal from "../ui/Modal";
import SectionIntro from "../ui/SectionIntro";

export default function ProjectsSection({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Projects & Research"
          title="Posters, product concepts, and research communication work"
          description="Each project card expands into a research brief with visual support, outcomes, and the techniques that drove it."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card group flex h-full flex-col overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyanova">
                  {project.type}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm uppercase tracking-[0.24em] soft-copy">{project.period}</p>
                <h3 className="mt-3 font-display text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 flex-1 leading-7 muted-copy">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.slice(0, 3).map((tool) => (
                    <span key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs muted-copy">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <p className="text-sm leading-6 text-biosignal">{project.outcome}</p>
                  <button type="button" onClick={() => setSelectedProject(project)} className="btn-secondary shrink-0">
                    Explore
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <Modal isOpen={Boolean(selectedProject)} onClose={() => setSelectedProject(null)} title={selectedProject?.title}>
        {selectedProject ? (
          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <DocumentViewer src={selectedProject.posterFile || selectedProject.image} alt={selectedProject.title} />
              <div className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-cyanova/80">Research brief</p>
                <p className="mt-4 leading-8 muted-copy">{selectedProject.detail}</p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-biosignal/80">Outcome</p>
                <p className="mt-3 leading-7">{selectedProject.outcome}</p>
              </div>

              <div className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-cyanova/80">Tools used</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm muted-copy">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-cyanova/80">Highlights</p>
                <ul className="mt-4 space-y-3">
                  {selectedProject.highlights.map((point) => (
                    <li key={point} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-7 muted-copy">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
