import { services } from "@/data/site";

export function Services() {
  return (
    <section id="what-we-do" className="services section-pad">
      <div className="section-head">
        <p className="section-label">What We Do</p>
        <h2>Everything we create is shaped by craft, innovation and technology.</h2>
      </div>
      <div className="service-list">
        {services.map((service) => (
          <article className="service-row" key={service.title}>
            <div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
            <ul className="tag-list" aria-label={`${service.title} capabilities`}>
              {service.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
