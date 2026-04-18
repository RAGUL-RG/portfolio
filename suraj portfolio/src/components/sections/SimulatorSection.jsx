import { useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { calculateSimulation } from "../../utils/portfolio";
import SectionIntro from "../ui/SectionIntro";

const defaults = {
  temperature: 37,
  ph: 6.8,
  agitation: 180,
  nutrient: 78
};

const sliders = [
  { name: "temperature", label: "Temperature", unit: "°C", min: 25, max: 45, step: 0.5 },
  { name: "ph", label: "pH", unit: "", min: 5, max: 8.5, step: 0.1 },
  { name: "agitation", label: "Agitation", unit: "rpm", min: 60, max: 280, step: 5 },
  { name: "nutrient", label: "Nutrient Feed", unit: "%", min: 20, max: 100, step: 1 }
];

export default function SimulatorSection() {
  const [parameters, setParameters] = useState(defaults);
  const simulation = calculateSimulation(parameters);

  return (
    <section id="simulator" className="pt-24">
      <div className="section-shell">
        <SectionIntro
          eyebrow="What-If Simulator"
          title="Interactive fermentation condition simulator"
          description="Visitors can adjust process conditions and see how a hypothetical biotech run responds in terms of yield, viability, and contamination pressure."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-card p-6 sm:p-8">
            <div className="grid gap-5">
              {sliders.map((slider) => (
                <label key={slider.name}>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-medium">{slider.label}</span>
                    <span className="text-sm text-cyanova">
                      {parameters[slider.name]}
                      {slider.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    value={parameters[slider.name]}
                    onChange={(event) =>
                      setParameters((current) => ({
                        ...current,
                        [slider.name]: Number(event.target.value)
                      }))
                    }
                    className="w-full accent-biosignal"
                  />
                </label>
              ))}
            </div>

            <div className="mt-8 rounded-[2rem] border border-biosignal/20 bg-biosignal/10 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-biosignal">Model insight</p>
              <p className="mt-3 leading-7">{simulation.recommendation}</p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-cyanova/80">Projected yield</p>
                <p className="mt-4 font-display text-4xl font-bold">{simulation.yieldScore}%</p>
              </div>
              <div className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-cyanova/80">Cell viability</p>
                <p className="mt-4 font-display text-4xl font-bold">{simulation.viability}%</p>
              </div>
              <div className="glass-card p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-cyanova/80">Contamination risk</p>
                <p className="mt-4 font-display text-4xl font-bold">{simulation.contaminationRisk}%</p>
              </div>
            </div>

            <div className="glass-card h-[24rem] p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-biosignal/80">Run forecast</p>
              <h3 className="mt-2 font-display text-2xl font-bold">Biomass vs metabolite output</h3>
              <ResponsiveContainer width="100%" height="82%">
                <LineChart data={simulation.timeSeries}>
                  <XAxis dataKey="day" stroke="#93AABC" tickLine={false} axisLine={false} />
                  <YAxis stroke="#93AABC" tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(4, 17, 29, 0.94)",
                      border: "1px solid rgba(100,228,255,0.15)",
                      borderRadius: "1rem",
                      color: "#F5FBFF"
                    }}
                  />
                  <Line type="monotone" dataKey="biomass" stroke="#64E4FF" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="metabolite" stroke="#3DFFAE" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
