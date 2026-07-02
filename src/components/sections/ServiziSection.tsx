import { services } from "@/content/services";
import { useContactLinks } from "@/hooks/useContactLinks";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function ServiziSection() {
  const { waGenerico } = useContactLinks();
  const visible = services.filter((s) => s.visible);

  return (
    <section id="servizi" className="bg-cream-dark px-5 py-[clamp(64px,9vw,112px)] sm:px-6">
      <div className="mx-auto max-w-container">
        <h2 className="mb-3 font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
          Cosa facciamo
        </h2>
        <p className="mb-9 max-w-[64ch] text-lg leading-relaxed">
          Manutenzione del verde, fatta bene e con costanza. Questi sono gli interventi che copriamo oggi.
        </p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,290px),1fr))] gap-[18px]">
          {visible.map((s) => (
            <div
              key={s.id}
              id={s.id}
              className="rounded-xl border border-border bg-[#FFFDF9] p-[26px] transition hover:-translate-y-0.5 hover:border-blu"
            >
              <span className="mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-cream-dark">
                <ServiceIcon name={s.icon} title={s.title} />
              </span>
              <h3 className="mb-2 font-display text-xl font-bold text-blu">{s.title}</h3>
              <p className="m-0 text-[16.5px] leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[17px] leading-relaxed text-muted">
          Non trovi quello che ti serve?{" "}
          <a href={waGenerico} className="font-semibold text-blu">
            Scrivici comunque
          </a>
          : se non è un lavoro per noi, te lo diciamo subito e onestamente.
        </p>
      </div>
    </section>
  );
}