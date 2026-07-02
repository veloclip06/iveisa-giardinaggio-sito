const items = [
  { icon: "documento", label: "Preventivo scritto in 24 ore", alt: "Icona documento — preventivo scritto" },
  { icon: "orologio", label: "Fattura e assicurazione", alt: "Icona orologio — fattura e assicurazione" },
  { icon: "fotocamera", label: "Foto a fine intervento", alt: "Icona fotocamera — foto a fine intervento" },
  { icon: "pin", label: "Valdelsa, entro 20 km", alt: "Icona pin — zona Valdelsa entro 20 km" },
];

export function TrustBarSection() {
  return (
    <section className="bg-cream-dark px-5 py-6 sm:px-6 sm:py-7">
      <div className="mx-auto grid max-w-container grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.icon} className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-[#FFFDF9] sm:h-[46px] sm:w-[46px]">
              <img src={`/icons/${item.icon}.svg`} alt={item.alt} width={24} height={24} />
            </span>
            <span className="text-[14.5px] font-bold leading-snug text-blu sm:text-[16.5px]">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}