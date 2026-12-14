function Section({ children, id, spacing = 'none', titleId }) {
  return (
    <section id={id} aria-labelledby={titleId} data-spacing={spacing}>
      {children}
    </section>
  );
}

export { Section };
