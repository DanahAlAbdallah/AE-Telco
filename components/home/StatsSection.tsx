import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { value: 500, suffix: "M+", label: "SMS per year" },
  { value: 150, suffix: "+", label: "Countries covered" },
  { value: 2000, suffix: "+", label: "Business clients" },
  { value: 200, suffix: "+", label: "Wholesale partners" },
  { value: 5, suffix: "+", label: "Years in telecom" },
];

export default function StatsSection() {
  return (
    <section className="border-y border-white/10 bg-brand-navy px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
            </p>

            <p className="mt-3 text-sm text-white/50">{stat.label}</p>

            <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-brand-pink" />
          </div>
        ))}
      </div>
    </section>
  );
}
