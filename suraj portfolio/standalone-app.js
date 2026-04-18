import React, { useEffect, useRef, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import { motion, AnimatePresence } from "https://esm.sh/framer-motion@11.11.17?deps=react@18.3.1,react-dom@18.3.1";
import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis
} from "https://esm.sh/recharts@2.13.3?deps=react@18.3.1,react-dom@18.3.1";
import emailjs from "https://esm.sh/@emailjs/browser@4.4.1";
import htm from "https://esm.sh/htm@3.1.1";
import { defaultPortfolio as importedPortfolio } from "./standalone-data.js";
import {
  mergePortfolioData,
  createPortfolioStats,
  calculateSimulation,
  storageKey,
  themeStorageKey,
  slugify
} from "./src/utils/portfolio.js";

const html = htm.bind(React.createElement);

const simulationDefaults = {
  temperature: 37,
  ph: 6.8,
  agitation: 180,
  nutrient: 78
};

const mapSvgPath =
  "M154 30L218 78L240 126L274 150L298 218L286 268L304 334L262 382L238 452L190 430L156 388L128 340L102 308L74 250L66 194L98 154L110 114L132 80L154 30Z";

const processSteps = [
  "Feedstock intake",
  "Bioreactor monitoring",
  "Fermentation analysis",
  "Scale-up review",
  "Process reporting"
];

const achievementAccent = {
  award: "Award",
  software: "Software",
  analytics: "Analytics"
};

const colors = ["#64E4FF", "#3DFFAE", "#5C8DFF", "#1FB5D8"];

const chartTooltipStyle = {
  background: "rgba(4, 17, 29, 0.94)",
  border: "1px solid rgba(100,228,255,0.15)",
  borderRadius: "1rem",
  color: "#F5FBFF"
};

const sliderConfig = [
  { name: "temperature", label: "Temperature", unit: "°C", min: 25, max: 45, step: 0.5 },
  { name: "ph", label: "pH", unit: "", min: 5, max: 8.5, step: 0.1 },
  { name: "agitation", label: "Agitation", unit: "rpm", min: 60, max: 280, step: 5 },
  { name: "nutrient", label: "Nutrient Feed", unit: "%", min: 20, max: 100, step: 1 }
];

const projectFields = [
  { name: "title", label: "Title", required: true },
  { name: "type", label: "Type", required: true },
  { name: "period", label: "Period", required: true },
  { name: "description", label: "Short description", type: "textarea", required: true, full: true },
  { name: "detail", label: "Detailed brief", type: "textarea", required: true, full: true },
  { name: "tools", label: "Tools (comma separated)", type: "list", required: true, full: true },
  { name: "outcome", label: "Outcome", type: "textarea", required: true, full: true },
  { name: "image", label: "Image or asset path", required: true, full: true },
  { name: "posterFile", label: "Poster/PDF path", required: true, full: true },
  { name: "highlights", label: "Highlights (comma separated)", type: "list", required: true, full: true }
];

const conferenceFields = [
  { name: "title", label: "Title", required: true },
  { name: "host", label: "Host", required: true },
  { name: "date", label: "Date", required: true },
  { name: "location", label: "Location", required: true },
  { name: "city", label: "City", required: true },
  { name: "description", label: "Description", type: "textarea", required: true, full: true },
  { name: "mapX", label: "Map X %", type: "number", min: 0, max: 100, step: 1, required: true },
  { name: "mapY", label: "Map Y %", type: "number", min: 0, max: 100, step: 1, required: true }
];

const experienceFields = [
  { name: "title", label: "Title", required: true },
  { name: "organization", label: "Organization", required: true },
  { name: "period", label: "Period", required: true },
  { name: "location", label: "Location", required: true },
  { name: "summary", label: "Summary", type: "textarea", required: true, full: true },
  { name: "responsibilities", label: "Responsibilities (comma separated)", type: "list", required: true, full: true },
  { name: "impact", label: "Impact", type: "textarea", required: true, full: true },
  { name: "skills", label: "Skills (comma separated)", type: "list", required: true, full: true }
];

const deepClone = (value) => JSON.parse(JSON.stringify(value));

function normalizeAssetPath(value) {
  if (typeof value === "string" && value.startsWith("/assets/")) {
    return `./public${value}`;
  }

  return value;
}

function normalizePortfolio(value) {
  if (Array.isArray(value)) {
    return value.map(normalizePortfolio);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizePortfolio(item)]));
  }

  return normalizeAssetPath(value);
}

function getDefaultPortfolio() {
  return normalizePortfolio(deepClone(importedPortfolio));
}

function getRouteFromHash() {
  return window.location.hash.startsWith("#/admin") ? "admin" : "home";
}

function loadPortfolio() {
  const fallback = getDefaultPortfolio();
  const stored = window.localStorage.getItem(storageKey);

  if (!stored) {
    return fallback;
  }

  try {
    return normalizePortfolio(mergePortfolioData(fallback, JSON.parse(stored)));
  } catch {
    return fallback;
  }
}

function useTypewriter(words, typingSpeed = 85, deletingSpeed = 48, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || !words.length) {
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    const nextText = isDeleting
      ? currentWord.slice(0, Math.max(text.length - 1, 0))
      : currentWord.slice(0, text.length + 1);

    const timeout = window.setTimeout(
      () => {
        setText(nextText);

        if (!isDeleting && nextText === currentWord) {
          setIsDeleting(true);
        }

        if (isDeleting && nextText.length === 0) {
          setIsDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
        }
      },
      !isDeleting && nextText === currentWord ? pause : isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, isDeleting, pause, text.length, typingSpeed, wordIndex, words]);

  return text;
}

function CountUp({ value, suffix = "" }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const target = ref.current;
    if (!target) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          let start;
          let frame;

          const tick = (timestamp) => {
            if (!start) {
              start = timestamp;
            }

            const progress = Math.min((timestamp - start) / 900, 1);
            setDisplayValue(Math.round(progress * value));

            if (progress < 1) {
              frame = window.requestAnimationFrame(tick);
            }
          };

          frame = window.requestAnimationFrame(tick);
          observer.disconnect();

          return () => window.cancelAnimationFrame(frame);
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [value]);

  return html`<span ref=${ref}>${displayValue}${suffix}</span>`;
}

function SectionIntro({ eyebrow, title, description, align = "left" }) {
  return html`
    <${motion.div}
      initial=${{ opacity: 0, y: 20 }}
      whileInView=${{ opacity: 1, y: 0 }}
      viewport=${{ once: true, amount: 0.35 }}
      transition=${{ duration: 0.5, ease: "easeOut" }}
      className=${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      ${eyebrow ? html`<span className="pill mb-4">${eyebrow}</span>` : null}
      <h2 className="section-title">${title}</h2>
      ${description ? html`<p className="muted-copy mt-4 text-base leading-7 sm:text-lg">${description}</p>` : null}
    <//>
  `;
}

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) {
      return undefined;
    }

    let animationFrame;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };

    const moveCursor = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
    };

    const animate = () => {
      ring.x += (mouse.x - ring.x) * 0.14;
      ring.y += (mouse.y - ring.y) * 0.14;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", moveCursor);
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return html`
    <div ref=${ringRef} className="floating-cursor-ring"></div>
    <div ref=${dotRef} className="floating-cursor"></div>
  `;
}

function BiotechCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let frame;

    const particles = Array.from({ length: 56 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 2.6 + 0.8,
      speed: Math.random() * 0.0015 + 0.0005
    }));

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (timestamp) => {
      const time = timestamp * 0.00055;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(4, 17, 29, 0.1)";
      context.fillRect(0, 0, width, height);

      for (let strand = 0; strand < 2; strand += 1) {
        const offset = strand === 0 ? width * 0.22 : width * 0.38;
        context.beginPath();

        for (let index = 0; index < 30; index += 1) {
          const y = (index / 29) * height;
          const x = offset + Math.sin(time * 3 + index * 0.45 + (strand ? Math.PI : 0)) * 42;

          if (index === 0) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }

        context.lineWidth = 3;
        context.strokeStyle = strand === 0 ? "rgba(100,228,255,0.58)" : "rgba(61,255,174,0.55)";
        context.stroke();
      }

      for (let index = 0; index < 26; index += 1) {
        const y = (index / 25) * height;
        const x1 = width * 0.22 + Math.sin(time * 3 + index * 0.52) * 42;
        const x2 = width * 0.38 + Math.sin(time * 3 + index * 0.52 + Math.PI) * 42;
        context.beginPath();
        context.moveTo(x1, y);
        context.lineTo(x2, y);
        context.lineWidth = 1.2;
        context.strokeStyle = "rgba(255,255,255,0.18)";
        context.stroke();
      }

      particles.forEach((particle) => {
        particle.y += particle.speed;
        if (particle.y > 1.05) {
          particle.y = -0.05;
          particle.x = Math.random();
        }

        context.beginPath();
        context.arc(particle.x * width, particle.y * height, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.x > 0.5 ? "rgba(61,255,174,0.42)" : "rgba(100,228,255,0.4)";
        context.fill();
      });

      frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return html`<canvas ref=${canvasRef} className="absolute inset-0 h-full w-full opacity-90"></canvas>`;
}

function ThemeToggle({ theme, onToggle }) {
  return html`
    <button type="button" onClick=${onToggle} className="theme-button" aria-label="Toggle theme">
      ${theme === "dark" ? "Light" : "Dark"}
    </button>
  `;
}

function DocumentViewer({ src, title, className = "" }) {
  if (!src) {
    return null;
  }

  const isPdf = src.toLowerCase().endsWith(".pdf");

  if (isPdf) {
    return html`
      <object data=${src} type="application/pdf" className=${`w-full rounded-[24px] border border-white/10 bg-black/20 ${className}`}>
        <iframe src=${src} title=${title} className="min-h-[28rem] w-full rounded-[24px]"></iframe>
      </object>
    `;
  }

  return html`<img src=${src} alt=${title} className=${`w-full rounded-[24px] object-cover ${className}`} loading="lazy" />`;
}

function Modal({ open, title, onClose, children }) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  return html`
    <${AnimatePresence}>
      ${open
        ? html`
            <${motion.div}
              className="modal-overlay"
              initial=${{ opacity: 0 }}
              animate=${{ opacity: 1 }}
              exit=${{ opacity: 0 }}
              onClick=${onClose}
            >
              <${motion.div}
                className="glass-card-strong modal-panel p-6 sm:p-8"
                initial=${{ opacity: 0, y: 30, scale: 0.98 }}
                animate=${{ opacity: 1, y: 0, scale: 1 }}
                exit=${{ opacity: 0, y: 20, scale: 0.98 }}
                transition=${{ duration: 0.28, ease: "easeOut" }}
                onClick=${(event) => event.stopPropagation()}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold">${title}</h3>
                  <button type="button" onClick=${onClose} className="icon-button" aria-label="Close dialog">Close</button>
                </div>
                ${children}
              <//>
            <//>
          `
        : null}
    <//>
  `;
}

function Header({ theme, onToggleTheme }) {
  return html`
    <header className="site-header">
      <div className="section-shell">
        <div className="glass-card site-nav">
          <a href="#home" className="font-display text-lg font-bold tracking-wide">
            Suraj Bio<span className="text-cyanova">.lab</span>
          </a>

          <nav className="nav-links">
            ${["Home", "About", "Skills", "Projects", "Internship", "Contact"].map((label) => {
              const href = `#${label.toLowerCase()}`;
              return html`<a key=${label} href=${href} className="nav-link">${label}</a>`;
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a href="./public/assets/suraj-resume.jpg" download className="btn-secondary">Resume</a>
            <${ThemeToggle} theme=${theme} onToggle=${onToggleTheme} />
          </div>
        </div>
      </div>
    </header>
  `;
}

function HeroSection({ personal, typedText, stats }) {
  return html`
    <section id="home" className="pt-20">
      <div className="section-shell">
        <div className="glass-card-strong hero-grid grid-sheen relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="absolute inset-0">
            <${BiotechCanvas} />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,17,29,0.94),rgba(4,17,29,0.42),rgba(4,17,29,0.78))]"></div>
          </div>

          <div className="relative z-10 flex flex-col justify-center">
            <span className="pill mb-5 w-fit">Biotech Research Dashboard</span>
            <h1 className="hero-name">${personal.name}</h1>
            <p className="mt-3 text-lg text-cyanova sm:text-2xl">${personal.title}</p>
            <div className="mt-6 max-w-2xl text-lg leading-8 muted-copy">
              <span>${typedText}</span><span className="typing-caret">|</span>
            </div>
            <p className="mt-6 max-w-2xl text-base leading-7 muted-copy sm:text-lg">${personal.summary}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href=${personal.resumeFile} download className="btn-secondary">Download Resume</a>
              <a href="#contact" className="btn-secondary">Contact</a>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              ${personal.focusAreas.map((area) => html`<span key=${area} className="chip">${area}</span>`)}
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-6">
            <${motion.div}
              className="glass-card ml-auto w-full max-w-md p-5"
              initial=${{ opacity: 0, x: 24 }}
              animate=${{ opacity: 1, x: 0 }}
              transition=${{ delay: 0.22, duration: 0.5 }}
            >
              <div className="profile-frame">
                <img src=${personal.profileImage} alt=${personal.name} className="profile-image" />
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="label-text text-biosignal/80">Current Focus</p>
                  <p className="mt-2 text-xl font-semibold">Translational biotech</p>
                </div>
                <div className="rounded-[18px] border border-biosignal/20 bg-biosignal/10 px-4 py-2 text-sm text-biosignal">Research-active</div>
              </div>
            <//>

            <div className="stats-grid">
              ${stats.map(
                (stat) => html`
                  <div key=${stat.id} className="glass-card p-5">
                    <div className="stat-number"><${CountUp} value=${stat.value} suffix=${stat.suffix} /></div>
                    <p className="mt-2 text-sm uppercase tracking-[0.24em] soft-copy">${stat.label}</p>
                  </div>
                `
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function DashboardSection({ researchDomains }) {
  return html`
    <section id="dashboard" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Portfolio Dashboard"
          title="A live overview of Suraj's scientific profile"
          description="This dashboard turns the portfolio into an explorable biotech system with visual insight, not just static resume content."
        />

        <div className="mt-12 two-col">
          <div className="glass-card h-[22rem] p-4 sm:p-6">
            <p className="label-text text-biosignal/80">Domain Mix</p>
            <h3 className="mt-2 font-display text-2xl font-bold">Research emphasis</h3>
            <div className="h-[78%]">
              <${ResponsiveContainer} width="100%" height="100%">
                <${PieChart}>
                  <${Pie}
                    data=${researchDomains}
                    dataKey="value"
                    nameKey="name"
                    innerRadius=${62}
                    outerRadius=${92}
                    paddingAngle=${4}
                    stroke="rgba(255,255,255,0.06)"
                  >
                    ${researchDomains.map(
                      (entry, index) => html`<${Cell} key=${entry.name} fill=${colors[index % colors.length]} />`
                    )}
                  <//>
                  <${Tooltip} contentStyle=${chartTooltipStyle} />
                <//>
              <//>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            ${[
              {
                title: "Research footprint",
                text: "Built around therapeutics, molecular techniques, microbiome exposure, and communication-driven research output."
              },
              {
                title: "Lab-to-storytelling pipeline",
                text: "Pairs hands-on technique awareness with poster design, presentation skill, and scientific clarity."
              },
              {
                title: "Translational bias",
                text: "Projects lean toward practical outcomes in wound healing, process scale-up thinking, and therapy communication."
              },
              {
                title: "Scalable portfolio architecture",
                text: "Data-driven sections update automatically through LocalStorage-backed admin controls."
              }
            ].map(
              (item, index) => html`
                <${motion.article}
                  key=${item.title}
                  className="glass-card p-6"
                  initial=${{ opacity: 0, y: 24 }}
                  whileInView=${{ opacity: 1, y: 0 }}
                  viewport=${{ once: true, amount: 0.25 }}
                  transition=${{ duration: 0.4, delay: index * 0.07 }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[18px] border border-cyanova/20 bg-cyanova/10 text-sm uppercase tracking-[0.24em] text-cyanova">
                    Bio
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">${item.title}</h3>
                  <p className="mt-3 text-sm leading-7 muted-copy">${item.text}</p>
                <//>
              `
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

function AboutSection({ about, personal }) {
  return html`
    <section id="about" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="About"
          title="A biotechnology learner building toward translational impact"
          description="Suraj's profile combines experimental awareness, industrial curiosity, and the ability to communicate biotech ideas with clarity and energy."
        />

        <div className="mt-12 two-col">
          <${motion.article}
            className="glass-card p-6 sm:p-8"
            initial=${{ opacity: 0, y: 24 }}
            whileInView=${{ opacity: 1, y: 0 }}
            viewport=${{ once: true, amount: 0.35 }}
          >
            <h3 className="font-display text-2xl font-bold">Professional summary</h3>
            <p className="mt-4 leading-8 muted-copy">${about.bio}</p>
            <div className="mt-8 rounded-[28px] border border-biosignal/20 bg-biosignal/10 p-5">
              <p className="label-text text-biosignal">Career goal</p>
              <p className="mt-3 leading-8">${personal.careerGoal}</p>
            </div>
          <//>

          <div className="space-y-4">
            ${about.timeline.map(
              (item, index) => html`
                <${motion.article}
                  key=${item.id}
                  className="glass-card timeline-card p-5 sm:p-6"
                  initial=${{ opacity: 0, x: 22 }}
                  whileInView=${{ opacity: 1, x: 0 }}
                  viewport=${{ once: true, amount: 0.25 }}
                  transition=${{ duration: 0.4, delay: index * 0.08 }}
                >
                  <div className="pl-4">
                    <span className="pill">${item.date}</span>
                    <h3 className="mt-4 font-display text-xl font-bold">${item.title}</h3>
                    <p className="mt-3 leading-7 muted-copy">${item.description}</p>
                  </div>
                <//>
              `
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

function SkillsSection({ skills }) {
  const radarData = skills.map((item) => ({ category: item.category, score: item.score }));

  return html`
    <section id="skills" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Skills"
          title="Interactive capability matrix"
          description="Core skills are grouped by laboratory domain and presented as both charted strengths and hover-ready execution detail."
        />

        <div className="mt-12 two-col">
          <div className="glass-card h-[22rem] p-4 sm:p-6">
            <p className="label-text text-cyanova/80">Skill Radar</p>
            <h3 className="mt-2 font-display text-2xl font-bold">Capability distribution</h3>
            <div className="h-[78%]">
              <${ResponsiveContainer} width="100%" height="100%">
                <${RadarChart} data=${radarData}>
                  <${PolarGrid} stroke="rgba(255,255,255,0.12)" />
                  <${PolarAngleAxis} dataKey="category" tick=${{ fill: "#c7d6e1", fontSize: 12 }} />
                  <${Radar} dataKey="score" stroke="#64E4FF" fill="#3DFFAE" fillOpacity=${0.28} strokeWidth=${2.5} />
                  <${Tooltip} cursor=${false} contentStyle=${chartTooltipStyle} />
                <//>
              <//>
            </div>
          </div>

          <div className="grid gap-4">
            ${skills.map(
              (skill, index) => html`
                <${motion.article}
                  key=${skill.id}
                  className="glass-card group relative overflow-hidden p-5"
                  initial=${{ opacity: 0, y: 24 }}
                  whileInView=${{ opacity: 1, y: 0 }}
                  viewport=${{ once: true, amount: 0.25 }}
                  transition=${{ duration: 0.4, delay: index * 0.07 }}
                >
                  <div className="pointer-events-none absolute right-4 top-4 max-w-xs rounded-[18px] border border-cyanova/20 bg-[#081624]/90 px-4 py-3 text-sm leading-6 opacity-0 transition duration-200 group-hover:opacity-100">
                    ${skill.usage}
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold">${skill.category}</h3>
                      <p className="mt-2 text-sm uppercase tracking-[0.24em] soft-copy">Usage snapshot on hover</p>
                    </div>
                    <span className="text-2xl font-bold text-cyanova">${skill.score}%</span>
                  </div>
                  <div className="progress-track mt-4">
                    <${motion.div}
                      className="progress-fill"
                      initial=${{ width: 0 }}
                      whileInView=${{ width: `${skill.score}%` }}
                      viewport=${{ once: true }}
                      transition=${{ duration: 0.7, delay: index * 0.08 }}
                    />
                  </div>
                  <div className="badge-row mt-5">
                    ${skill.tools.map((tool) => html`<span key=${tool} className="chip">${tool}</span>`)}
                  </div>
                <//>
              `
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}

function ProjectsSection({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return html`
    <section id="projects" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Projects & Research"
          title="Posters, product concepts, and research communication work"
          description="Each card expands into a research brief with visuals, outcomes, and the techniques that drove it."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          ${projects.map(
            (project, index) => html`
              <${motion.article}
                key=${project.id}
                className="glass-card group flex h-full flex-col overflow-hidden"
                initial=${{ opacity: 0, y: 24 }}
                whileInView=${{ opacity: 1, y: 0 }}
                viewport=${{ once: true, amount: 0.25 }}
                transition=${{ duration: 0.4, delay: index * 0.07 }}
              >
                <div className="relative overflow-hidden">
                  <img src=${project.image} alt=${project.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyanova">
                    ${project.type}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm uppercase tracking-[0.24em] soft-copy">${project.period}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold">${project.title}</h3>
                  <p className="mt-3 flex-1 leading-7 muted-copy">${project.description}</p>
                  <div className="badge-row mt-5">
                    ${project.tools.slice(0, 3).map((tool) => html`<span key=${tool} className="chip">${tool}</span>`)}
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="text-sm leading-6 text-biosignal">${project.outcome}</p>
                    <button type="button" onClick=${() => setSelectedProject(project)} className="btn-secondary shrink-0">Explore</button>
                  </div>
                </div>
              <//>
            `
          )}
        </div>
      </div>

      <${Modal} open=${Boolean(selectedProject)} onClose=${() => setSelectedProject(null)} title=${selectedProject?.title || ""}>
        ${selectedProject
          ? html`
              <div className="two-col">
                <div className="space-y-6">
                  <${DocumentViewer}
                    src=${selectedProject.posterFile || selectedProject.image}
                    title=${selectedProject.title}
                    className="max-h-[34rem] object-contain"
                  />
                  <div className="glass-card p-5">
                    <p className="label-text text-cyanova/80">Research brief</p>
                    <p className="mt-4 leading-8 muted-copy">${selectedProject.detail}</p>
                  </div>
                </div>
                <div className="space-y-5">
                  <div className="glass-card p-5">
                    <p className="label-text text-biosignal/80">Outcome</p>
                    <p className="mt-3 leading-7">${selectedProject.outcome}</p>
                  </div>
                  <div className="glass-card p-5">
                    <p className="label-text text-cyanova/80">Tools used</p>
                    <div className="badge-row mt-4">
                      ${selectedProject.tools.map((tool) => html`<span key=${tool} className="chip">${tool}</span>`)}
                    </div>
                  </div>
                  <div className="glass-card p-5">
                    <p className="label-text text-cyanova/80">Highlights</p>
                    <div className="mt-4 space-y-3">
                      ${selectedProject.highlights.map(
                        (point) => html`<div key=${point} className="rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-sm leading-7 muted-copy">${point}</div>`
                      )}
                    </div>
                  </div>
                </div>
              </div>
            `
          : null}
      <//>
    </section>
  `;
}

function InternshipSection({ experiences }) {
  const internship = experiences.find((item) => item.organization === "NLC India Limited") || experiences[0];
  const supporting = experiences.filter((item) => item.id !== internship.id);

  return html`
    <section id="internship" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Internship"
          title="Industrial biotechnology case study"
          description="Suraj's NLC India experience is presented as a systems case study to show how academic biotechnology ideas translate inside process-driven environments."
        />

        <div className="mt-12 two-col">
          <${motion.article}
            className="glass-card p-6 sm:p-8"
            initial=${{ opacity: 0, y: 24 }}
            whileInView=${{ opacity: 1, y: 0 }}
            viewport=${{ once: true, amount: 0.35 }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="pill">${internship.period}</span>
              <span className="rounded-full border border-biosignal/20 bg-biosignal/10 px-3 py-1 text-sm text-biosignal">${internship.organization}</span>
            </div>
            <h3 className="mt-5 font-display text-3xl font-bold">${internship.title}</h3>
            <p className="mt-4 leading-8 muted-copy">${internship.summary}</p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-5">
                <p className="label-text text-cyanova/80">Responsibilities</p>
                <div className="mt-4 space-y-3">
                  ${internship.responsibilities.map((item) => html`<p key=${item} className="text-sm leading-7 muted-copy">${item}</p>`)}
                </div>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-white/5 p-5">
                <p className="label-text text-biosignal/80">Impact</p>
                <p className="mt-4 text-sm leading-7 muted-copy">${internship.impact}</p>
                <div className="badge-row mt-5">
                  ${internship.skills.map((skill) => html`<span key=${skill} className="chip">${skill}</span>`)}
                </div>
              </div>
            </div>
          <//>

          <div className="glass-card grid-sheen p-6">
            <div className="process-flow">
              ${processSteps.map(
                (step, index) => html`
                  <div key=${step} className="process-step">
                    <${motion.div}
                      className="process-index"
                      initial=${{ scale: 0.85, opacity: 0 }}
                      whileInView=${{ scale: 1, opacity: 1 }}
                      viewport=${{ once: true }}
                      transition=${{ delay: index * 0.1, duration: 0.35 }}
                    >
                      ${index + 1}
                    <//>
                    <div className="flex-1 rounded-[20px] border border-white/10 bg-white/5 px-4 py-3">
                      <p className="font-medium">${step}</p>
                      <div className="progress-track mt-3">
                        <${motion.div}
                          className="progress-fill"
                          initial=${{ width: 0 }}
                          whileInView=${{ width: "100%" }}
                          viewport=${{ once: true }}
                          transition=${{ delay: index * 0.12, duration: 0.55 }}
                        />
                      </div>
                    </div>
                  </div>
                `
              )}
            </div>
          </div>
        </div>

        ${supporting.length
          ? html`
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                ${supporting.map(
                  (experience) => html`
                    <article key=${experience.id} className="glass-card p-5">
                      <p className="text-sm uppercase tracking-[0.24em] soft-copy">${experience.period}</p>
                      <h3 className="mt-3 font-display text-xl font-bold">${experience.title}</h3>
                      <p className="mt-2 text-sm text-cyanova">${experience.organization}</p>
                      <p className="mt-4 leading-7 muted-copy">${experience.summary}</p>
                    </article>
                  `
                )}
              </div>
            `
          : null}
      </div>
    </section>
  `;
}

function AchievementsSection({ achievements }) {
  return html`
    <section id="achievements" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Achievements"
          title="Recognition and skill-building milestones"
          description="Numbers animate into view to emphasize awards, certifications, and training outcomes that already shape Suraj's academic profile."
        />

        <div className="mt-12 three-col">
          ${achievements.map(
            (achievement, index) => html`
              <${motion.article}
                key=${achievement.id}
                className="glass-card p-6"
                initial=${{ opacity: 0, y: 24 }}
                whileInView=${{ opacity: 1, y: 0 }}
                viewport=${{ once: true, amount: 0.3 }}
                transition=${{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] border border-biosignal/20 bg-biosignal/10 text-xs uppercase tracking-[0.2em] text-biosignal">
                  ${achievementAccent[achievement.icon] || "Bio"}
                </div>
                <div className="mt-5">
                  <div className="stat-number"><${CountUp} value=${achievement.value} suffix=${achievement.suffix} /></div>
                  <h3 className="mt-3 font-display text-xl font-bold">${achievement.title}</h3>
                  <p className="mt-4 leading-7 muted-copy">${achievement.description}</p>
                </div>
              <//>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

function ConferenceSection({ conferences }) {
  return html`
    <section id="conferences" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Conferences & Workshops"
          title="Learning timeline with an interactive event map"
          description="Conference participation is shown as both a chronological pathway and a geographic footprint of biotech exposure."
        />

        <div className="mt-12 two-col">
          <div className="space-y-4">
            ${conferences.map(
              (conference, index) => html`
                <${motion.article}
                  key=${conference.id}
                  className="glass-card timeline-card p-5"
                  initial=${{ opacity: 0, x: -20 }}
                  whileInView=${{ opacity: 1, x: 0 }}
                  viewport=${{ once: true, amount: 0.25 }}
                  transition=${{ duration: 0.4, delay: index * 0.06 }}
                >
                  <div className="pl-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="pill">${conference.date}</span>
                      <span className="text-sm text-cyanova">${conference.location}</span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold">${conference.title}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.24em] soft-copy">${conference.host}</p>
                    <p className="mt-4 leading-7 muted-copy">${conference.description}</p>
                  </div>
                <//>
              `
            )}
          </div>

          <div className="glass-card map-stage overflow-hidden p-6">
            <svg viewBox="0 0 360 480" className="map-outline" aria-hidden="true">
              <path d=${mapSvgPath} fill="rgba(100,228,255,0.08)" stroke="rgba(100,228,255,0.4)" strokeWidth="3"></path>
            </svg>
            ${conferences.map(
              (conference) => html`
                <div
                  key=${conference.id}
                  className="map-point absolute"
                  style=${{ left: `${conference.coordinates.x}%`, top: `${conference.coordinates.y}%` }}
                >
                  <div className="map-pin"></div>
                  <div className="map-tooltip">
                    <p className="font-medium">${conference.city}</p>
                    <p className="mt-1 text-sm muted-copy">${conference.title}</p>
                  </div>
                </div>
              `
            )}
            <div className="absolute bottom-5 left-5 rounded-[18px] border border-white/10 bg-black/40 px-4 py-3 text-sm muted-copy">
              Interactive conference footprint across Suraj's biotech learning journey.
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function EducationSection({ education }) {
  return html`
    <section id="education" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Education"
          title="Academic foundation"
          description="A focused biotechnology degree with steady progress, research momentum, and a growing interdisciplinary toolkit."
        />

        <${motion.div}
          className="glass-card mt-12 p-6 sm:p-8"
          initial=${{ opacity: 0, y: 24 }}
          whileInView=${{ opacity: 1, y: 0 }}
          viewport=${{ once: true, amount: 0.35 }}
        >
          <div className="two-col">
            <div>
              <span className="pill">${education.duration}</span>
              <h3 className="mt-5 font-display text-3xl font-bold">${education.degree}</h3>
              <p className="mt-3 text-lg text-cyanova">${education.institution}</p>
              <p className="mt-2 muted-copy">${education.location}</p>
              <p className="mt-5 leading-8 muted-copy">${education.summary}</p>
            </div>
            <div className="rounded-[26px] border border-white/10 bg-white/5 p-6">
              <p className="label-text text-biosignal">Current CGPA</p>
              <p className="mt-4 font-display text-5xl font-bold">${education.cgpa}</p>
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between text-sm muted-copy">
                  <span>Degree progress</span>
                  <span>${education.progress}%</span>
                </div>
                <div className="progress-track">
                  <${motion.div}
                    className="progress-fill"
                    initial=${{ width: 0 }}
                    whileInView=${{ width: `${education.progress}%` }}
                    viewport=${{ once: true }}
                    transition=${{ duration: 0.8 }}
                  />
                </div>
              </div>
            </div>
          </div>
        <//>
      </div>
    </section>
  `;
}

function NotebookSection({ notes }) {
  const filters = ["All", ...new Set(notes.map((note) => note.entryType))];
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredNotes = notes.filter((note) => activeFilter === "All" || note.entryType === activeFilter);

  return html`
    <section id="notebook" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Digital Lab Notebook"
          title="Research journaling with a scientist's-eye view"
          description="This notebook-inspired section captures experiments, reflections, and learning notes in a format closer to a working research log than a static profile."
        />

        <div className="mt-8 flex flex-wrap gap-3">
          ${filters.map(
            (filter) => html`
              <button
                key=${filter}
                type="button"
                onClick=${() => setActiveFilter(filter)}
                className=${`rounded-full border px-4 py-2 text-sm transition ${
                  activeFilter === filter ? "border-biosignal/30 bg-biosignal/10 text-biosignal" : "border-white/10 bg-white/5"
                }`}
              >
                ${filter}
              </button>
            `
          )}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          ${filteredNotes.map(
            (note, index) => html`
              <${motion.article}
                key=${note.id}
                className="glass-card notebook-line p-6"
                initial=${{ opacity: 0, y: 22 }}
                whileInView=${{ opacity: 1, y: 0 }}
                viewport=${{ once: true, amount: 0.25 }}
                transition=${{ duration: 0.4, delay: index * 0.07 }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="pill">${note.entryType}</span>
                  <span className="text-xs uppercase tracking-[0.2em] soft-copy">${note.status}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">${note.title}</h3>
                <p className="mt-2 text-sm text-cyanova">${note.date}</p>
                <p className="mt-4 min-h-[8rem] leading-8 muted-copy">${note.notes}</p>
                <div className="mt-6 rounded-[22px] border border-cyanova/20 bg-cyanova/8 p-4 text-sm leading-7 muted-copy">
                  <span className="font-semibold">Observation:</span> ${note.observation}
                </div>
              <//>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

function SimulatorSection() {
  const [parameters, setParameters] = useState(simulationDefaults);
  const simulation = calculateSimulation(parameters);

  return html`
    <section id="simulator" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="What-If Simulator"
          title="Interactive fermentation condition simulator"
          description="Visitors can adjust process conditions and see how a hypothetical biotech run responds in yield, viability, and contamination pressure."
        />

        <div className="mt-12 two-col">
          <div className="glass-card p-6 sm:p-8">
            <div className="grid gap-5">
              ${sliderConfig.map(
                (slider) => html`
                  <label key=${slider.name}>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-medium">${slider.label}</span>
                      <span className="text-sm text-cyanova">
                        ${parameters[slider.name]}${slider.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min=${slider.min}
                      max=${slider.max}
                      step=${slider.step}
                      value=${parameters[slider.name]}
                      onInput=${(event) =>
                        setParameters((current) => ({
                          ...current,
                          [slider.name]: Number(event.target.value)
                        }))}
                      className="w-full accent-biosignal"
                    />
                  </label>
                `
              )}
            </div>
            <div className="mt-8 rounded-[26px] border border-biosignal/20 bg-biosignal/10 p-5">
              <p className="label-text text-biosignal">Model insight</p>
              <p className="mt-3 leading-7">${simulation.recommendation}</p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="glass-card p-5">
                <p className="label-text text-cyanova/80">Projected yield</p>
                <p className="mt-4 font-display text-4xl font-bold">${simulation.yieldScore}%</p>
              </div>
              <div className="glass-card p-5">
                <p className="label-text text-cyanova/80">Cell viability</p>
                <p className="mt-4 font-display text-4xl font-bold">${simulation.viability}%</p>
              </div>
              <div className="glass-card p-5">
                <p className="label-text text-cyanova/80">Contamination risk</p>
                <p className="mt-4 font-display text-4xl font-bold">${simulation.contaminationRisk}%</p>
              </div>
            </div>

            <div className="glass-card h-[24rem] p-5">
              <p className="label-text text-biosignal/80">Run forecast</p>
              <h3 className="mt-2 font-display text-2xl font-bold">Biomass vs metabolite output</h3>
              <div className="h-[82%]">
                <${ResponsiveContainer} width="100%" height="100%">
                  <${LineChart} data=${simulation.timeSeries}>
                    <${XAxis} dataKey="day" stroke="#93AABC" tickLine=${false} axisLine=${false} />
                    <${YAxis} stroke="#93AABC" tickLine=${false} axisLine=${false} />
                    <${Tooltip} contentStyle=${chartTooltipStyle} />
                    <${Line} type="monotone" dataKey="biomass" stroke="#64E4FF" strokeWidth=${3} dot=${false} />
                    <${Line} type="monotone" dataKey="metabolite" stroke="#3DFFAE" strokeWidth=${3} dot=${false} />
                  <//>
                <//>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function ResumeSection({ personal }) {
  return html`
    <section id="resume" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Resume"
          title="Resume access with embedded viewer"
          description="The resume is embedded directly into the portfolio so visitors can scan credentials without leaving the experience."
        />

        <div className="mt-12 two-col">
          <div className="glass-card p-6 sm:p-8">
            <p className="label-text text-biosignal/80">Quick facts</p>
            <h3 className="mt-3 font-display text-3xl font-bold">${personal.name}</h3>
            <p className="mt-2 text-lg text-cyanova">${personal.title}</p>
            <p className="mt-5 leading-8 muted-copy">${personal.summary}</p>
            <div className="mt-6 space-y-3 text-sm muted-copy">
              <p>Email: ${personal.email}</p>
              <p>Phone: ${personal.phone}</p>
              <p>Location: ${personal.location}</p>
            </div>
            <a href=${personal.resumeFile} download className="btn-primary mt-8">Download Resume</a>
          </div>

          <div className="glass-card p-4 sm:p-6">
            <${DocumentViewer} src=${personal.resumeFile} title="Suraj resume" className="max-h-[50rem] object-contain" />
          </div>
        </div>
      </div>
    </section>
  `;
}

function ContactSection({ personal }) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const setField = (field, value) => {
    setFormState((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", message: "" });

    const config = window.PORTFOLIO_CONFIG || {};

    try {
      if (config.emailjsServiceId && config.emailjsTemplateId && config.emailjsPublicKey) {
        await emailjs.send(
          config.emailjsServiceId,
          config.emailjsTemplateId,
          {
            from_name: formState.name,
            from_email: formState.email,
            subject: formState.subject,
            message: formState.message,
            to_name: personal.name
          },
          config.emailjsPublicKey
        );

        setStatus({ type: "success", message: "Message sent successfully through EmailJS." });
      } else {
        const mailtoUrl = `mailto:${personal.email}?subject=${encodeURIComponent(formState.subject || "Portfolio enquiry")}&body=${encodeURIComponent(
          `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
        )}`;
        window.location.href = mailtoUrl;
        setStatus({
          type: "info",
          message: "EmailJS keys are not configured yet, so a pre-filled email draft was opened instead."
        });
      }

      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({ type: "error", message: "Message delivery failed. Please verify the EmailJS configuration." });
    } finally {
      setSubmitting(false);
    }
  };

  return html`
    <section id="contact" className="section-space">
      <div className="section-shell">
        <${SectionIntro}
          eyebrow="Contact"
          title="Start a conversation"
          description="The contact module is wired for EmailJS and includes direct shortcuts for email, phone, and resume access."
        />

        <div className="mt-12 two-col">
          <div className="space-y-4">
            <div className="glass-card p-6">
              <p className="label-text text-cyanova/80">Email</p>
              <h3 className="mt-4 font-display text-xl font-bold">${personal.email}</h3>
            </div>
            <div className="glass-card p-6">
              <p className="label-text text-biosignal/80">Phone</p>
              <h3 className="mt-4 font-display text-xl font-bold">${personal.phone}</h3>
            </div>
            <div className="glass-card p-6">
              <h3 className="font-display text-xl font-bold">Links</h3>
              <div className="mt-4 space-y-3">
                ${personal.socialLinks.map(
                  (link) => html`
                    <a key=${link.id} href=${link.href} className="flex items-center justify-between rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 transition hover:bg-white/10">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] soft-copy">${link.label}</p>
                        <p className="mt-1">${link.value}</p>
                      </div>
                      <span className="text-cyanova">Open</span>
                    </a>
                  `
                )}
              </div>
            </div>
          </div>

          <form onSubmit=${handleSubmit} className="glass-card p-6 sm:p-8">
            <div className="form-grid">
              <label>
                <span className="mb-2 block text-sm font-medium muted-copy">Your name</span>
                <input className="input-shell" value=${formState.name} onInput=${(event) => setField("name", event.target.value)} required />
              </label>
              <label>
                <span className="mb-2 block text-sm font-medium muted-copy">Email</span>
                <input type="email" className="input-shell" value=${formState.email} onInput=${(event) => setField("email", event.target.value)} required />
              </label>
              <label className="full-span">
                <span className="mb-2 block text-sm font-medium muted-copy">Subject</span>
                <input className="input-shell" value=${formState.subject} onInput=${(event) => setField("subject", event.target.value)} required />
              </label>
              <label className="full-span">
                <span className="mb-2 block text-sm font-medium muted-copy">Message</span>
                <textarea className="textarea-shell" value=${formState.message} onInput=${(event) => setField("message", event.target.value)} required></textarea>
              </label>
            </div>
            <div className="mt-6 flex flex-col items-start gap-4">
              <button type="submit" className="btn-primary" disabled=${submitting}>${submitting ? "Sending..." : "Send message"}</button>
              ${status.message
                ? html`
                    <p className=${`text-sm ${
                      status.type === "success" ? "text-biosignal" : status.type === "error" ? "text-rose-300" : "text-cyanova"
                    }`}>
                      ${status.message}
                    </p>
                  `
                : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
}

function Footer() {
  return html`
    <footer className="site-footer">
      <div className="section-shell">
        <div className="glass-card flex flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-bold">Suraj Rishab Kumar</p>
            <p className="mt-2 muted-copy">
              Built as a biotech portfolio system with research storytelling, interactive visuals, and dynamic updates.
            </p>
          </div>
          <a href="#home" className="btn-secondary">Back to top</a>
        </div>
      </div>
    </footer>
  `;
}

function parseFieldValue(field, value) {
  if (field.type === "list") {
    return value
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean);
  }

  if (field.type === "number") {
    return Number(value);
  }

  return value.trim();
}

function createInitialForm(fields) {
  return fields.reduce((accumulator, field) => ({ ...accumulator, [field.name]: field.defaultValue || "" }), {});
}

function CollectionEditor({ title, description, fields, items, onCreate, onUpdate, onDelete, itemToForm, formToItem, preview }) {
  const [formState, setFormState] = useState(createInitialForm(fields));
  const [editingId, setEditingId] = useState("");

  const resetForm = () => {
    setFormState(createInitialForm(fields));
    setEditingId("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const parsed = fields.reduce(
      (accumulator, field) => ({
        ...accumulator,
        [field.name]: parseFieldValue(field, formState[field.name] || "")
      }),
      {}
    );

    const payload = formToItem ? formToItem(parsed) : parsed;

    if (editingId) {
      onUpdate(editingId, payload);
    } else {
      onCreate(payload);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    const next = itemToForm
      ? itemToForm(item)
      : fields.reduce(
          (accumulator, field) => ({
            ...accumulator,
            [field.name]: Array.isArray(item[field.name]) ? item[field.name].join(", ") : item[field.name] || ""
          }),
          {}
        );
    setFormState(next);
    setEditingId(item.id);
  };

  return html`
    <section className="glass-card p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">${title}</h2>
          <p className="mt-2 muted-copy">${description}</p>
        </div>
        ${editingId ? html`<button type="button" onClick=${resetForm} className="btn-secondary">Cancel edit</button>` : null}
      </div>

      <form onSubmit=${handleSubmit} className="form-grid">
        ${fields.map(
          (field) => html`
            <label key=${field.name} className=${field.full ? "full-span" : ""}>
              <span className="mb-2 block text-sm font-medium muted-copy">${field.label}</span>
              ${field.type === "textarea"
                ? html`
                    <textarea
                      className="textarea-shell"
                      value=${formState[field.name]}
                      onInput=${(event) => setFormState((current) => ({ ...current, [field.name]: event.target.value }))}
                      required=${field.required}
                    ></textarea>
                  `
                : html`
                    <input
                      type=${field.type === "number" ? "number" : "text"}
                      min=${field.min}
                      max=${field.max}
                      step=${field.step}
                      className="input-shell"
                      value=${formState[field.name]}
                      onInput=${(event) => setFormState((current) => ({ ...current, [field.name]: event.target.value }))}
                      required=${field.required}
                    />
                  `}
            </label>
          `
        )}
        <div className="full-span">
          <button type="submit" className="btn-primary">${editingId ? "Update entry" : "Add entry"}</button>
        </div>
      </form>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        ${items.map(
          (item) => html`
            <article key=${item.id} className="rounded-[26px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">${item.title}</h3>
                  <p className="mt-1 text-sm soft-copy">${preview(item)}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick=${() => handleEdit(item)} className="btn-secondary">Edit</button>
                  <button type="button" onClick=${() => onDelete(item.id)} className="btn-secondary">Delete</button>
                </div>
              </div>
            </article>
          `
        )}
      </div>
    </section>
  `;
}

function AdminPage({ portfolio, addItem, updateItem, deleteItem, resetPortfolio, onGoHome }) {
  return html`
    <main className="min-h-screen px-4 py-8 sm:px-6">
      <div className="section-shell">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="pill">Hidden Admin Route</span>
            <h1 className="mt-4 font-display text-4xl font-bold">Portfolio content console</h1>
            <p className="mt-3 max-w-3xl muted-copy">
              Add, edit, and delete projects, conferences, and experiences. Changes are stored in browser LocalStorage and appear on the public site immediately.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick=${onGoHome} className="btn-secondary">Back to portfolio</button>
            <button type="button" onClick=${resetPortfolio} className="btn-primary">Reset defaults</button>
          </div>
        </div>

        <div className="admin-grid">
          <${CollectionEditor}
            title="Projects manager"
            description="Use this to publish new projects, posters, or research briefs."
            fields=${projectFields}
            items=${portfolio.projects}
            onCreate=${(payload) => addItem("projects", payload)}
            onUpdate=${(id, payload) => updateItem("projects", id, payload)}
            onDelete=${(id) => deleteItem("projects", id)}
            preview=${(item) => `${item.type} • ${item.period}`}
            itemToForm=${(item) => ({
              title: item.title,
              type: item.type,
              period: item.period,
              description: item.description,
              detail: item.detail,
              tools: item.tools.join(", "),
              outcome: item.outcome,
              image: item.image,
              posterFile: item.posterFile,
              highlights: item.highlights.join(", ")
            })}
          />

          <${CollectionEditor}
            title="Conferences manager"
            description="Add workshops, symposia, and conference participation records."
            fields=${conferenceFields}
            items=${portfolio.conferences}
            onCreate=${(payload) =>
              addItem("conferences", {
                title: payload.title,
                host: payload.host,
                date: payload.date,
                location: payload.location,
                city: payload.city,
                description: payload.description,
                coordinates: {
                  x: payload.mapX,
                  y: payload.mapY
                }
              })}
            onUpdate=${(id, payload) =>
              updateItem("conferences", id, {
                title: payload.title,
                host: payload.host,
                date: payload.date,
                location: payload.location,
                city: payload.city,
                description: payload.description,
                coordinates: {
                  x: payload.mapX,
                  y: payload.mapY
                }
              })}
            onDelete=${(id) => deleteItem("conferences", id)}
            preview=${(item) => `${item.date} • ${item.location}`}
            itemToForm=${(item) => ({
              title: item.title,
              host: item.host,
              date: item.date,
              location: item.location,
              city: item.city,
              description: item.description,
              mapX: item.coordinates.x,
              mapY: item.coordinates.y
            })}
          />

          <${CollectionEditor}
            title="Experiences manager"
            description="Maintain internships, assistantships, and research roles."
            fields=${experienceFields}
            items=${portfolio.experiences}
            onCreate=${(payload) => addItem("experiences", payload)}
            onUpdate=${(id, payload) => updateItem("experiences", id, payload)}
            onDelete=${(id) => deleteItem("experiences", id)}
            preview=${(item) => `${item.organization} • ${item.period}`}
            itemToForm=${(item) => ({
              title: item.title,
              organization: item.organization,
              period: item.period,
              location: item.location,
              summary: item.summary,
              responsibilities: item.responsibilities.join(", "),
              impact: item.impact,
              skills: item.skills.join(", ")
            })}
          />
        </div>
      </div>
    </main>
  `;
}

function HomePage({ portfolio, theme, onToggleTheme }) {
  const typedText = useTypewriter(portfolio.personal.taglines);
  const stats = createPortfolioStats(portfolio);

  return html`
    <${Header} theme=${theme} onToggleTheme=${onToggleTheme} />
    <main>
      <${HeroSection} personal=${portfolio.personal} typedText=${typedText} stats=${stats} />
      <${DashboardSection} researchDomains=${portfolio.researchDomains} />
      <${AboutSection} about=${portfolio.about} personal=${portfolio.personal} />
      <${SkillsSection} skills=${portfolio.skills} />
      <${ProjectsSection} projects=${portfolio.projects} />
      <${InternshipSection} experiences=${portfolio.experiences} />
      <${AchievementsSection} achievements=${portfolio.achievements} />
      <${ConferenceSection} conferences=${portfolio.conferences} />
      <${EducationSection} education=${portfolio.education} />
      <${NotebookSection} notes=${portfolio.notebook} />
      <${SimulatorSection} />
      <${ResumeSection} personal=${portfolio.personal} />
      <${ContactSection} personal=${portfolio.personal} />
    </main>
    <${Footer} />
  `;
}

function App() {
  const [portfolio, setPortfolio] = useState(loadPortfolio);
  const [theme, setTheme] = useState(window.localStorage.getItem(themeStorageKey) || "dark");
  const [route, setRoute] = useState(getRouteFromHash);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    window.__portfolioAppMounted = true;
  }, []);

  useEffect(() => {
    if (route !== "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (window.location.hash && !window.location.hash.startsWith("#/")) {
      window.setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
    }
  }, [route]);

  const addItem = (section, item) => {
    const normalizedItem = normalizePortfolio(item);

    setPortfolio((current) => ({
      ...current,
      [section]: [
        {
          id: normalizedItem.id || `${slugify(normalizedItem.title || normalizedItem.name || section)}-${Date.now()}`,
          ...normalizedItem
        },
        ...current[section]
      ]
    }));
  };

  const updateItem = (section, id, updates) => {
    const normalizedUpdates = normalizePortfolio(updates);

    setPortfolio((current) => ({
      ...current,
      [section]: current[section].map((item) => (item.id === id ? { ...item, ...normalizedUpdates } : item))
    }));
  };

  const deleteItem = (section, id) => {
    setPortfolio((current) => ({
      ...current,
      [section]: current[section].filter((item) => item.id !== id)
    }));
  };

  const resetPortfolio = () => {
    setPortfolio(getDefaultPortfolio());
  };

  const goHome = () => {
    window.location.hash = "#home";
  };

  return html`
    <${CustomCursor} />
    ${route === "admin"
      ? html`
          <${AdminPage}
            portfolio=${portfolio}
            addItem=${addItem}
            updateItem=${updateItem}
            deleteItem=${deleteItem}
            resetPortfolio=${resetPortfolio}
            onGoHome=${goHome}
          />
        `
      : html`<${HomePage} portfolio=${portfolio} theme=${theme} onToggleTheme=${() => setTheme((current) => (current === "dark" ? "light" : "dark"))} />`}
  `;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
