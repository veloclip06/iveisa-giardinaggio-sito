import { useIsMobile } from "@/hooks/useMediaQuery";
import { useScrollPast } from "@/hooks/useScrollPast";
import { useContactLinks } from "@/hooks/useContactLinks";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { PhoneButton } from "@/components/ui/PhoneButton";

export function MobileCtaBar() {
  const isMobile = useIsMobile();
  const scrolled = useScrollPast(560);
  const { waGenerico, telHref } = useContactLinks();

  if (!isMobile || !scrolled) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[120] flex gap-2.5 border-t border-[#E4DCCB] bg-[#FFFDF9] px-3.5 py-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(22,52,79,0.08)]">
      <a
        href={waGenerico}
        className="flex flex-[1.3] items-center justify-center gap-2 rounded-[10px] bg-whatsapp px-2.5 py-[13px] text-[16.5px] font-bold text-white no-underline min-h-12"
      >
        <WhatsAppIcon size={18} />
        <span>WhatsApp</span>
      </a>
      <PhoneButton href={telHref} variant="sticky">
        Chiama
      </PhoneButton>
    </div>
  );
}