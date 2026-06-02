export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-topline">
        <p>We are</p>
      </div>
      <div className="hero-mark" aria-hidden="true">
        Moah
      </div>
      <div className="hero-intro">
        <h1>
          A Creative Studio shaping
          <br />
          the paths brands take next.
        </h1>
        <a className="scroll-link" href="#who-we-are">
          Scroll
          <span aria-hidden="true">v</span>
        </a>
      </div>
    </section>
  );
}
