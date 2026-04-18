import { motion } from "framer-motion";

export default function SectionIntro({ eyebrow, title, description, align = "left" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow ? <span className="pill mb-4">{eyebrow}</span> : null}
      <h2 className="section-title">{title}</h2>
      {description ? <p className="muted-copy mt-4 text-base leading-7 sm:text-lg">{description}</p> : null}
    </motion.div>
  );
}
