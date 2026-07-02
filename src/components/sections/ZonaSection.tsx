import { areas } from "@/content/areas";
import { useContactLinks } from "@/hooks/useContactLinks";

export function ZonaSection() {
  const { waSecondeCase } = useContactLinks();

  return (
    <section id="zona" className="bg-cream px-5 py-[clamp(64px,9vw,112px)] sm:px-6">
      <div className="mx-auto max-w-[820px] text-center">
        <h2 className="mb-3.5 font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
          Dove lavoriamo
        </h2>
        <p className="mb-7 text-lg leading-relaxed">
          Siamo di Poggibonsi e lavoriamo in tutta la Valdelsa, entro circa 20 km:
        </p>
        <div className="mb-7 flex flex-wrap justify-center gap-2.5">
          {areas.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-[7px] rounded-full border border-border bg-cream-dark px-[18px] py-2.5 text-base font-semibold text-blu"
            >
              <img src="/icons/pin.svg" alt={`Icona pin — ${area}`} width={15} height={15} loading="lazy" />
              {area}
            </span>
          ))}
        </div>
        <p className="m-0 text-[17px] leading-relaxed text-muted">
          Per case vacanza e agriturismi arriviamo anche un po&apos; più lontano:{" "}
          <a href={waSecondeCase} className="font-semibold text-blu">
            scrivici e vediamo insieme
          </a>
          .
        </p>
      </div>
    </section>
  );
}