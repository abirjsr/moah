import { workItems } from "@/data/site";

export function WorkGrid() {
  return (
    <section id="our-work" className="work section-pad">
      <div className="section-head">
        <p className="section-label">Our work</p>
        <h2>Selected work shaped for what comes next.</h2>
      </div>
      <div className="work-grid">
        {workItems.map((item, index) => (
          <article className="work-item" key={item.title}>
            <div className="work-image">
              <img src={item.image} alt={`Illustration of ${item.title}`} loading={index > 1 ? "lazy" : "eager"} />
            </div>
            <div className="work-copy">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
