import { motion } from "framer-motion";

const steps = [
  "Feedstock intake",
  "Bioreactor monitoring",
  "Fermentation analysis",
  "Scale-up review",
  "Process reporting"
];

export default function ProcessFlowDiagram() {
  return (
    <div className="glass-card grid-sheen relative overflow-hidden p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(61,255,174,0.12),transparent_48%)]" />
      <div className="relative flex flex-col gap-5">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.35 }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-biosignal/25 bg-biosignal/10 text-sm font-semibold text-biosignal"
            >
              {index + 1}
            </motion.div>
            <div className="flex-1">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="font-medium">{step}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-cyanova to-biosignal"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
