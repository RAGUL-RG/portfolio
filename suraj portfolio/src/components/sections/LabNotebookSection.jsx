import { useState } from "react";
import { motion } from "framer-motion";
import SectionIntro from "../ui/SectionIntro";

export default function LabNotebookSection({ notes }) {
  const filters = ["All", ...new Set(notes.map((note) => note.entryType))];
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredNotes = notes.filter((note) => activeFilter === "All" || note.entryType === activeFilter);

  return (
    <section id="notebook" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Digital Lab Notebook"
          title="Research journaling with a scientist's-eye view"
          description="This notebook-inspired section captures Suraj's experiments, reflections, and learning notes in a format that feels closer to a working research log than a static profile."
        />

        <div className="mt-8 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeFilter === filter ? "border-biosignal/30 bg-biosignal/10 text-biosignal" : "border-white/10 bg-white/5 muted-copy"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {filteredNotes.map((note, index) => (
            <motion.article
              key={note.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card notebook-line p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="pill">{note.entryType}</span>
                <span className="text-xs uppercase tracking-[0.2em] soft-copy">{note.status}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{note.title}</h3>
              <p className="mt-2 text-sm text-cyanova">{note.date}</p>
              <p className="mt-4 min-h-[8rem] leading-8 muted-copy">{note.notes}</p>
              <div className="mt-6 rounded-[1.5rem] border border-cyanova/20 bg-cyanova/8 p-4 text-sm leading-7 muted-copy">
                <span className="font-semibold">Observation:</span> {note.observation}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
