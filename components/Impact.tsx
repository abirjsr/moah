import { impactStats } from "@/data/site";

export function Impact() {
  return (
    <section className="impact section-pad">
      <div className="section-head">
        <p className="section-label">Our Impact</p>
        <h2>Beyond the noise, we focus on what truly matters: results that transform brands and people.</h2>
      </div>
      <div className="stats-grid">
        {impactStats.map((stat) => (
          <div className="stat" key={stat.value}>
            <strong>{stat.value}</strong>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
