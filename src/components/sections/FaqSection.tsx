import { useState } from "react";
import { faq } from "@/content/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-cream-dark px-5 py-[clamp(64px,9vw,112px)] sm:px-6">
      <div className="mx-auto max-w-[780px]">
        <h2 className="mb-6 font-display text-[clamp(28px,4vw,40px)] font-bold leading-[1.15] tracking-tight text-blu">
          Domande frequenti
        </h2>
        <div className="flex flex-col">
          {faq.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.q} className="border-b border-[#DDD4C2]">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent px-1 py-[19px] text-left font-display text-[19px] font-semibold text-blu"
                >
                  <span>{item.q}</span>
                  <span
                    className="shrink-0 text-[26px] font-normal leading-none text-gold transition-transform"
                    style={{ transform: open ? "rotate(45deg)" : "none" }}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {open && (
                  <p className="m-0 px-1 pb-5 text-[17px] leading-[1.65] text-[#4A5561]">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}