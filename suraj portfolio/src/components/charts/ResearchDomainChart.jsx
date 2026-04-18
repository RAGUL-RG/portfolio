import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const colors = ["#64E4FF", "#3DFFAE", "#5C8DFF", "#1FB5D8"];

export default function ResearchDomainChart({ data }) {
  return (
    <div className="glass-card h-[22rem] p-4 sm:p-6">
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.3em] text-biosignal/80">Domain Mix</p>
        <h3 className="mt-2 font-display text-2xl font-bold">Research emphasis</h3>
      </div>
      <ResponsiveContainer width="100%" height="78%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={62}
            outerRadius={92}
            paddingAngle={4}
            stroke="rgba(255,255,255,0.06)"
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "rgba(4, 17, 29, 0.94)",
              border: "1px solid rgba(100,228,255,0.15)",
              borderRadius: "1rem",
              color: "#F5FBFF"
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
