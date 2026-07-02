const items = [
  { icon: "documento", label: "Preventivo scritto in 24 ore", alt: "Icona documento — preventivo scritto" },
  { icon: "orologio", label: "Fattura e assicurazione", alt: "Icona orologio — fattura e assicurazione" },
  { icon: "fotocamera", label: "Foto a fine intervento", alt: "Icona fotocamera — foto a fine intervento" },
  { icon: "pin", label: "Valdelsa, entro 20 km", alt: "Icona pin — zona Valdelsa entro 20 km" },
];

export function TrustBarSection() {
  return (
    <section className="bg-cream-dark px-6 py-7">
      <div className="mx-auto grid max-w-container grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {items.map((item) => (
          <div key={item.icon} className="flex items-center gap-3">
            <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-border bg-[#FFFDF9]">
              <img src={`/icons/${item.icon}.svg`} alt={item.alt} width={24} height={24} />
            </span>
            <span className="text-[16.5px] font-bold text-blu">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}