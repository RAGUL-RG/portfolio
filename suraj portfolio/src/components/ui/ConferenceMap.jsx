import { motion } from "framer-motion";
import { FaLocationDot } from "react-icons/fa6";

export default function ConferenceMap({ items }) {
  return (
    <div className="glass-card map-grid relative h-[28rem] overflow-hidden p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(100,228,255,0.15),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(61,255,174,0.12),transparent_34%)]" />
      <svg
        viewBox="0 0 360 480"
        className="absolute left-1/2 top-1/2 h-[88%] -translate-x-1/2 -translate-y-1/2 opacity-40"
        aria-hidden="true"
      >
        <path
          d="M154 30L218 78L240 126L274 150L298 218L286 268L304 334L262 382L238 452L190 430L156 388L128 340L102 308L74 250L66 194L98 154L110 114L132 80L154 30Z"
          fill="rgba(100,228,255,0.08)"
          stroke="rgba(100,228,255,0.4)"
          strokeWidth="3"
        />
      </svg>

      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: index * 0.08, duration: 0.28 }}
          className="group absolute"
          style={{ left: `${item.coordinates.x}%`, top: `${item.coordinates.y}%` }}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-biosignal/30 bg-biosignal/10 text-biosignal shadow-glow">
            <FaLocationDot />
          </div>
          <div className="pointer-events-none absolute left-12 top-1/2 z-10 min-w-[15rem] -translate-y-1/2 rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 opacity-0 shadow-2xl transition duration-200 group-hover:opacity-100">
            <p className="font-medium">{item.city}</p>
            <p className="mt-1 text-sm muted-copy">{item.title}</p>
          </div>
        </motion.div>
      ))}

      <div className="absolute bottom-5 left-5 rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-sm muted-copy">
        Interactive conference footprint across Suraj&apos;s biotech learning journey.
      </div>
    </div>
  );
}
