import { useState } from "react";
import { Link } from "react-router-dom";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const { waGenerico } = useContactLinks();

  return (
    <header className="sticky top-0 z-[100] border-b border-[#E7E0D2] bg-[rgba(250,248,244,0.93)] backdrop-blur-[8px]">
      <div className="mx-auto flex h-[68px] max-w-container items-center justify-between gap-3 px-4 sm:px-5">
        <Link
          to="/#top"
          className="whitespace-nowrap font-display text-[17px] font-extrabold tracking-tight text-blu no-underline sm:text-[19px]"
        >
          Iveisa <span className="font-semibold text-[#5A6B7C]">Giardinaggio</span>
        </Link>
        <nav className="hidden gap-[26px] lg:flex">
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
        <div className="flex items-center gap-1.5 sm:gap-3">
          <WhatsAppButton href={waGenerico} variant="header">
            <span className="hidden min-[400px]:inline sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Scrivici su WhatsApp</span>
          </WhatsAppButton>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Chiudi il menu" : "Apri il menu"}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#E2DACB] bg-[#FFFDF9] text-blu transition hover:bg-cream-dark lg:hidden"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
              className={`transition-transform duration-300 ease-in-out ${menuOpen ? "rotate-90" : ""}`}
            >
              {menuOpen ? (
                <>
                  <path d="M5 5l14 14" />
                  <path d="M19 5L5 19" />
                </>
              ) : (
                <>
                  <path d="M4 6.5h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17.5h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:hidden ${
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav className="min-h-0 overflow-hidden" inert={!menuOpen}>
          <div
            className={`border-t border-[#E7E0D2] px-4 pb-2 pt-1 transition-opacity duration-300 ${
              menuOpen ? "opacity-100" : "opacity-0"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center border-b border-[#EFE9DC] px-1 text-[17px] font-semibold text-text no-underline transition last:border-b-0 hover:text-blu"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
