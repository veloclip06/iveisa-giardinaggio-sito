import { reviews } from "@/content/reviews";
import { site } from "@/content/site";

function Stars({ color }: { color: string }) {
  return (
    <span className="text-[17px] tracking-[3px]" style={{ color }} aria-hidden="true">
      ★★★★★
    </span>
  );
}

export function RecensioniSection() {
  if (!site.flags.showReviews) return null;
  const items = reviews.filter((r) => r.visible).map((r) => {
    const isPlaceholder = r.author.startsWith("[");
    return { ...r, isPlaceholder, starColor: isPlaceholder ? "#C9C2B4" : "#C08A3E" };
  });

  return (
    <section className="bg-cream-dark px-5 py-[clamp(64px,9vw,112px)] sm:px-6">
      <div className="mx-auto max-w-container">
        <h2 className="mb-9 font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
          Cosa dicono i clienti
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,290px),1fr))] gap-[18px]">
          {items.map((r) => (
            <div
              key={r.id}
              className="flex flex-col gap-3 rounded-xl border border-dashed border-[#D8CFBC] bg-[#FFFDF9] p-6"
            >
              {r.isPlaceholder && (
                <span className="self-start rounded-md bg-cream-dark px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7A7260]">
                  Segnaposto
                </span>
              )}
              <Stars color={r.starColor} />
              <p className="m-0 text-[16.5px] italic leading-relaxed text-muted">{r.text}</p>
              <span className="text-[15.5px] font-bold text-blu">
                {r.author} · {r.comune}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}