import { useEffect, useState } from "react";
import { useContactLinks } from "@/hooks/useContactLinks";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { PhoneButton } from "@/components/ui/PhoneButton";

/**
 * Visibile appena i bottoni CTA dell'hero escono dallo schermo verso l'alto:
 * la barra li "sostituisce". Fallback sull'hero intero (es. su /privacy resta nascosta).
 */
function useHeroCtaScrolledPast(): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const target = document.getElementById("hero-cta") ?? document.getElementById("hero");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return past;
}

export function MobileCtaBar() {
  const visible = useHeroCtaScrolledPast();
  const { waGenerico, telHref } = useContactLinks();

  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-0 left-0 right-0 z-[120] flex gap-2.5 border-t border-[#E4DCCB] bg-[#FFFDF9] px-3.5 py-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(22,52,79,0.08)] transition-transform duration-300 ease-out lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={waGenerico}
        tabIndex={visible ? 0 : -1}
        className="flex flex-[1.3] items-center justify-center gap-2 rounded-[10px] bg-whatsapp px-2.5 py-[13px] text-[16.5px] font-bold text-white no-underline min-h-12"
      >
        <WhatsAppIcon size={18} />
        <span>WhatsApp</span>
      </a>
      <PhoneButton href={telHref} variant="sticky" className={visible ? "" : "pointer-events-none"}>
        Chiama
      </PhoneButton>
    </div>
  );
}
