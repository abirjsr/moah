import { whyItems } from "@/data/site";

export function WhyMoah() {
  return (
    <section id="why-moah" className="why section-pad">
      <div className="why-intro">
        <p className="section-label">Why Moah</p>
        <h2>
          No handoffs, no waiting for sign-offs. Just shared vision and
          real-time collaboration that turns ideas into action.
        </h2>
        <a href="mailto:info@moah.studio?subject=Moah%20methodology">Read our full methodology</a>
      </div>
      <div className="why-grid">
        {whyItems.map((item, index) => (
          <article className="why-item" key={item.eyebrow}>
            <div>
              <p>{item.eyebrow}</p>
              <h3>{item.title}</h3>
            </div>
            <span>{item.body}</span>
            <strong aria-hidden="true">{String(index + 1).padStart(2, "0")}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
