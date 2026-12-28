export function SiteFooter() {
  return (
    <footer className="folio-shell mt-[var(--folio-space-7)] flex flex-col gap-2 border-t border-[color:var(--folio-hairline)] py-8 md:flex-row md:justify-between" data-testid="footer-site">
      <span className="folio-display text-xl">FOLIO</span>
      <span className="folio-ui text-muted-foreground">Independent designers, read slowly. Opening soon.</span>
      <span className="folio-ui text-muted-foreground">&copy; {new Date().getFullYear()}</span>
    </footer>
  );
}
