// Demo sitelerde köşede duran "Konsept çalışma" etiketi.
export function ConceptNote({ label }: { label: string }) {
  return (
    // Alt köşede durur: üstteki menü ile çakışmaz. Telefonda alttaki çubuğun üstündedir.
    <span className="pointer-events-none fixed bottom-[4.75rem] left-3 z-30 rounded bg-black/70 px-2 py-1 text-[11px] font-medium text-white md:bottom-3">
      {label}
    </span>
  );
}
