import { navItems } from "@/data/site";

export function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="#hero" aria-label="Moah Studio home">
        MOAH
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="button button-small" href="mailto:info@moah.studio">
        Let's talk
      </a>
    </header>
  );
}
