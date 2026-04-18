import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";

export default function SkillsRadarChart({ data }) {
  const chartData = data.map((item) => ({
    category: item.category,
    score: item.score
  }));

  return (
    <div className="glass-card h-[22rem] p-4 sm:p-6">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.3em] text-cyanova/80">Skill Radar</p>
        <h3 className="mt-2 font-display text-2xl font-bold">Capability distribution</h3>
      </div>
      <ResponsiveContainer width="100%" height="78%">
        <RadarChart data={chartData}>
          <PolarGrid stroke="rgba(255,255,255,0.12)" />
          <PolarAngleAxis dataKey="category" tick={{ fill: "#c7d6e1", fontSize: 12 }} />
          <Radar
            name="Skill score"
            dataKey="score"
            stroke="#64E4FF"
            fill="#3DFFAE"
            fillOpacity={0.28}
            strokeWidth={2.5}
          />
          <Tooltip
            cursor={false}
            contentStyle={{
              background: "rgba(4, 17, 29, 0.94)",
              border: "1px solid rgba(100,228,255,0.15)",
              borderRadius: "1rem",
              color: "#F5FBFF"
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
