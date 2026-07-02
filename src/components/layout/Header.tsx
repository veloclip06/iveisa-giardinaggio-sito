import { Link } from "react-router-dom";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useContactLinks } from "@/hooks/useContactLinks";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const navLinks = [
  { href: "#servizi", label: "Servizi" },
  { href: "#manutenzione", label: "Manutenzione" },
  { href: "#come-funziona", label: "Come funziona" },
  { href: "#zona", label: "Zona" },
  { href: "#contatti", label: "Contatti" },
];

export function Header() {
  const isMobile = useIsMobile();
  const { waGenerico } = useContactLinks();

  return (
    <header className="sticky top-0 z-[100] border-b border-[#E7E0D2] bg-[rgba(250,248,244,0.93)] backdrop-blur-[8px]">
      <div className="mx-auto flex h-[68px] max-w-container items-center justify-between gap-4 px-5">
        <Link
          to="/#top"
          className="whitespace-nowrap font-display text-[19px] font-extrabold tracking-tight text-blu no-underline"
        >
          Iveisa <span className="font-semibold text-[#5A6B7C]">Giardinaggio</span>
        </Link>
        {!isMobile && (
          <nav className="flex gap-[26px]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-semibold text-text no-underline transition hover:text-blu"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
        <WhatsAppButton href={waGenerico} variant="header">
          Scrivici su WhatsApp
        </WhatsAppButton>
      </div>
    </header>
  );
}