import { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaDownload, FaXmark } from "react-icons/fa6";
import ThemeToggle from "../ui/ThemeToggle";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Internship", href: "#internship" },
  { label: "Contact", href: "#contact" }
];

export default function Navigation({ resumeFile }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="section-shell px-0">
        <div className="glass-card flex items-center justify-between px-4 py-3 sm:px-6">
          <a href="#home" className="font-display text-lg font-bold tracking-wide">
            Suraj Bio<span className="text-cyanova">.lab</span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium muted-copy transition hover:text-cyanova">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={resumeFile} download className="btn-secondary">
              <FaDownload />
              Resume
            </a>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="glass-card flex h-11 w-11 items-center justify-center rounded-full"
              onClick={() => setIsOpen((current) => !current)}
              aria-label="Toggle navigation"
            >
              {isOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <div className="glass-card mt-3 flex flex-col gap-3 p-4 lg:hidden">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                {link.label}
              </a>
            ))}
            <a href={resumeFile} download className="btn-secondary justify-center">
              <FaDownload />
              Download Resume
            </a>
          </div>
        ) : null}
      </div>
    </motion.header>
  );
}
