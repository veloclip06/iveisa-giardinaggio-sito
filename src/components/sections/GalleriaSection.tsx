import { gallery } from "@/content/gallery";
import { site } from "@/content/site";
import { OptimizedImage, parseImagePath } from "@/components/ui/OptimizedImage";

function GalleryPanel({ label, src, comune, side }: { label: string; src: string; comune: string; side: "before" | "after" }) {
  const sideLabel = side === "before" ? "Prima" : "Dopo";
  const alt = src
    ? `${sideLabel}: ${label}, ${comune}`
    : `Segnaposto — foto in arrivo (${sideLabel.toLowerCase()})`;

  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative flex aspect-[4/3] items-center justify-center bg-[repeating-linear-gradient(135deg,#F0EBE0_0_12px,#F6F2E9_12px_24px)]"
      >
        <span className="absolute left-2.5 top-2.5 rounded-md bg-blu/85 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#F7F3EA]">
          {sideLabel}
        </span>
        <span className="font-mono text-[11.5px] text-placeholder">Foto in arrivo</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden">
      <span className="absolute left-2.5 top-2.5 z-10 rounded-md bg-blu/85 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#F7F3EA]">
        {sideLabel}
      </span>
      <OptimizedImage
        sources={parseImagePath(src)}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

export function GalleriaSection() {
  if (!site.flags.showGallery) return null;
  const items = gallery.filter((g) => g.visible);

  return (
    <section className="bg-cream px-5 py-[clamp(64px,9vw,112px)] sm:px-6">
      <div className="mx-auto max-w-container">
        <h2 className="mb-3 font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
          I lavori parlano da soli
        </h2>
        <p className="mb-9 max-w-[64ch] text-lg leading-relaxed">
          Una selezione di interventi recenti in zona, prima e dopo.
        </p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[repeat(auto-fill,minmax(min(100%,310px),1fr))]">
          {items.map((g) => (
            <figure key={g.id} className="m-0 overflow-hidden rounded-[14px] border border-border bg-[#FFFDF9]">
              <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-0.5">
                <GalleryPanel label={g.label} src={g.before} comune={g.comune} side="before" />
                <GalleryPanel label={g.label} src={g.after} comune={g.comune} side="after" />
              </div>
              <figcaption className="px-[18px] py-[15px] text-[15.5px] leading-snug">
                <strong className="text-blu">{g.comune}</strong> · {g.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}