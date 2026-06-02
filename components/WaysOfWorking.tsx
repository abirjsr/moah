import { workingModes } from "@/data/site";

export function WaysOfWorking() {
  return (
    <section className="ways section-pad">
      <div className="section-head">
        <p className="section-label">Ways of Working</p>
        <h2>We start here, then tweak and tailor the approach to your team.</h2>
      </div>
      <div className="mode-grid">
        {workingModes.map((mode, index) => (
          <div className="mode" key={mode}>
            <small>{String(index + 1).padStart(2, "0")}</small>
            <span>{mode}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
