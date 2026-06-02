type CalloutProps = {
  compact?: boolean;
};

export function Callout({ compact = false }: CalloutProps) {
  return (
    <section className={compact ? "callout callout-compact" : "callout"}>
      <div>
        <h2>We're shaping what's next.</h2>
        <p>Get an early look, request our capabilities deck.</p>
      </div>
      <a className="button" href="mailto:info@moah.studio?subject=Capabilities%20Deck">
        Request Deck
      </a>
    </section>
  );
}
