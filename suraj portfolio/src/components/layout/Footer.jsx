import { FaArrowUpRightFromSquare } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="pb-8 pt-16">
      <div className="section-shell">
        <div className="glass-card flex flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-bold">Suraj Rishab Kumar</p>
            <p className="mt-2 muted-copy">
              Built as a biotech portfolio system with research storytelling, interactive visuals, and dynamic updates.
            </p>
          </div>
          <a href="#home" className="btn-secondary">
            Back to top
            <FaArrowUpRightFromSquare />
          </a>
        </div>
      </div>
    </footer>
  );
}
