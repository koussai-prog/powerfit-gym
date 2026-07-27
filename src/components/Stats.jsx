const stats = [
  {
    value: "2500+",
    label: "Active Members",
  },
  {
    value: "45+",
    label: "Professional Coaches",
  },
  {
    value: "12",
    label: "Years Experience",
  },
];

function Stats() {
  return (
    <div className="mt-12 flex flex-wrap gap-10">
      {stats.map((stat) => (
        <div key={stat.label}>
          <h3 className="text-3xl font-bold text-[var(--color-dark)]">
            {stat.value}
          </h3>

          <p className="text-sm text-[var(--color-text-muted)]">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Stats;