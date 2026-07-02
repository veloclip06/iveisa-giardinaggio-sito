import { useContactLinks } from "@/hooks/useContactLinks";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CheckMark } from "@/components/ui/CheckMark";
import { PlaceholderBlock } from "@/components/ui/PlaceholderBlock";

const bullets = [
  "Interventi programmati anche quando non ci sei",
  "Report fotografico dopo ogni passaggio",
  "Giardino pronto per il tuo arrivo o per i tuoi ospiti",
];

export function SecondeCaseSection() {
  const { waSecondeCase } = useContactLinks();

  return (
    <section className="bg-cream px-6 py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto grid max-w-container grid-cols-1 items-center gap-[clamp(36px,5vw,64px)] min-[420px]:grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]">
        <div>
          <h2 className="mb-5 text-balance font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
            Hai una casa in Valdelsa ma vivi altrove? Il giardino è in buone mani.
          </h2>
          <p className="mb-4 text-lg leading-[1.68]">
            Molti dei giardini che curiamo appartengono a chi in Valdelsa non ci abita tutto l&apos;anno: seconde case, case vacanza, agriturismi e B&amp;B. Per chi è lontano, il problema non è il prezzo: è potersi fidare senza esserci.
          </p>
          <p className="mb-6 text-lg leading-[1.68]">
            Per questo dopo ogni intervento mandiamo un report con le foto del lavoro fatto. Tu vedi il giardino in ordine dal telefono, ovunque sei. E se arrivano ospiti, lo trovi pronto.
          </p>
          <div className="mb-[30px] flex flex-col gap-[11px]">
            {bullets.map((text) => (
              <div key={text} className="flex items-start gap-3">
                <CheckMark color="#C08A3E" size={19} />
                <span className="text-[17px] leading-snug">{text}</span>
              </div>
            ))}
          </div>
          <WhatsAppButton href={waSecondeCase} variant="compact">
            Parliamone su WhatsApp
          </WhatsAppButton>
        </div>
        <PlaceholderBlock
          alt="Segnaposto — foto in arrivo"
          caption="[FOTO — report fotografico inviato su WhatsApp dopo un passaggio]"
        />
      </div>
    </section>
  );
}