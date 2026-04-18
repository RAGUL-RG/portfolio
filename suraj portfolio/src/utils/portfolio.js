export const storageKey = "suraj-biotech-portfolio";
export const themeStorageKey = "suraj-biotech-theme";

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function mergePortfolioData(base, overrides) {
  if (Array.isArray(base)) {
    return Array.isArray(overrides) ? overrides : base;
  }

  if (base && typeof base === "object") {
    const result = { ...base };

    if (!overrides || typeof overrides !== "object") {
      return result;
    }

    Object.keys(overrides).forEach((key) => {
      if (key in base) {
        result[key] = mergePortfolioData(base[key], overrides[key]);
      } else {
        result[key] = overrides[key];
      }
    });

    return result;
  }

  return overrides ?? base;
}

export function createPortfolioStats(portfolio) {
  const techniqueSet = new Set();

  portfolio.skills.forEach((skill) => {
    skill.tools.forEach((tool) => techniqueSet.add(tool));
  });

  return [
    {
      id: "projects",
      label: "Projects & Posters",
      value: portfolio.projects.length,
      suffix: "+"
    },
    {
      id: "techniques",
      label: "Techniques Mastered",
      value: techniqueSet.size,
      suffix: "+"
    },
    {
      id: "conferences",
      label: "Conferences Attended",
      value: portfolio.conferences.length,
      suffix: ""
    },
    {
      id: "achievements",
      label: "Achievements Logged",
      value: portfolio.achievements.length,
      suffix: ""
    }
  ];
}

export function calculateSimulation(parameters) {
  const { temperature, ph, agitation, nutrient } = parameters;

  const yieldScore = clamp(
    95 -
      Math.abs(temperature - 37) * 4.2 -
      Math.abs(ph - 6.8) * 19 +
      (agitation - 160) * 0.12 +
      (nutrient - 70) * 0.25,
    32,
    98
  );

  const viability = clamp(
    92 -
      Math.abs(temperature - 36.5) * 4.4 -
      Math.abs(ph - 7) * 16 +
      (nutrient - 60) * 0.18,
    36,
    99
  );

  const contaminationRisk = clamp(
    14 +
      Math.abs(ph - 6.8) * 22 +
      Math.max(0, temperature - 38) * 8 +
      Math.max(0, 150 - agitation) * 0.2 -
      nutrient * 0.08,
    6,
    78
  );

  const timeSeries = Array.from({ length: 7 }, (_, index) => {
    const day = index + 1;
    const growthTrend = clamp(yieldScore * 0.28 + day * 7 - contaminationRisk * 0.16, 18, 92);
    const metaboliteTrend = clamp(viability * 0.34 + day * 5 - Math.abs(ph - 6.8) * 5, 20, 96);

    return {
      day: `Day ${day}`,
      biomass: Number(growthTrend.toFixed(1)),
      metabolite: Number(metaboliteTrend.toFixed(1))
    };
  });

  const recommendation =
    contaminationRisk > 45
      ? "Adjust pH and agitation to reduce contamination pressure before scale-up."
      : yieldScore > 85
        ? "Conditions are favorable for a high-yield run. Consider documenting this window as a preferred batch profile."
        : "Refine nutrient feed and hold temperature closer to the optimal fermentation band for stronger output.";

  return {
    yieldScore: Number(yieldScore.toFixed(1)),
    viability: Number(viability.toFixed(1)),
    contaminationRisk: Number(contaminationRisk.toFixed(1)),
    recommendation,
    timeSeries
  };
}

export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
