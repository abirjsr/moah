export function Footer() {
  return (
    <footer className="footer section-pad">
      <div className="footer-main">
        <a className="logo footer-logo" href="#hero" aria-label="Back to top">
          Moah
        </a>
        <div className="footer-cta">
          <h2>Let's create the paths your brand takes next.</h2>
          <a className="email-link" href="mailto:info@moah.studio">
            INFO@MOAH.STUDIO
          </a>
        </div>
        <div className="socials">
          <a href="#hero">Back To Top</a>
          <span>Socials</span>
          <a href="https://www.linkedin.com/company/moahstudio" target="_blank" rel="noreferrer">
            LINKEDIN
          </a>
          <a href="https://www.instagram.com/wearemoah" target="_blank" rel="noreferrer">
            INSTAGRAM
          </a>
        </div>
      </div>
      <div className="legal">
        <span>KVK 94387516</span>
        <span>&copy; MOAH STUDIO 2025</span>
      </div>
    </footer>
  );
}
