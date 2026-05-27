export function Footer() {
  return (
    <footer className="border-t border-cocoa/5 bg-white/50 mt-16">
      <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-bold text-h4">
          <span className="text-2xl">🫂</span>
          <span className="text-gradient font-display italic">Klique</span>
        </div>
        <p className="text-tiny text-slate text-center">
          We take a tiny fee. You take the savings.{" "}
          <span className="italic">It just Kliques.</span>
        </p>
        <p className="text-tiny text-mute">
          A Cleo concept · 2026 © Cleo AI Ltd
        </p>
      </div>
    </footer>
  );
}
