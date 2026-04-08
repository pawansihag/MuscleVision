export interface Benchmark {
  id: string;
  title: string;
  description: string;
  muscleMassScore: number;
  bodyFatRange: string;
  keyFeatures: string[];
  image: string;
}

export const BENCHMARKS: Benchmark[] = [
  {
    id: "lean-athletic",
    title: "Lean Athletic",
    description: "Focus on agility and functional strength with moderate muscle mass.",
    muscleMassScore: 65,
    bodyFatRange: "8-12%",
    keyFeatures: ["Visible abs", "Good vascularity", "Defined shoulders"],
    image: "https://picsum.photos/seed/fitness1/800/600"
  },
  {
    id: "power-builder",
    title: "Power Builder",
    description: "High muscle volume with significant strength focus.",
    muscleMassScore: 85,
    bodyFatRange: "12-18%",
    keyFeatures: ["Thick back", "Large quads", "Full chest"],
    image: "https://picsum.photos/seed/fitness2/800/600"
  },
  {
    id: "pro-physique",
    title: "Pro Physique",
    description: "Maximum muscle development with extreme definition.",
    muscleMassScore: 95,
    bodyFatRange: "5-8%",
    keyFeatures: ["Deep separation", "Extreme vascularity", "Perfect symmetry"],
    image: "https://picsum.photos/seed/fitness3/800/600"
  }
];
