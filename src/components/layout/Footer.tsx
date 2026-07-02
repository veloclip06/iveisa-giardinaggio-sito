import { Link } from "react-router-dom";
import { useContactLinks } from "@/hooks/useContactLinks";
import { site } from "@/content/site";

export function Footer() {
  const { phone, telHref, waGenerico, email, emailHref, hasEmail, legalRow } = useContactLinks();

  return (
    <footer className="bg-blu-scuro px-5 py-12 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-container flex-wrap justify-between gap-7">
        <div className="max-w-[420px]">
          <p className="mb-1.5 font-display text-lg font-bold text-[#F7F3EA]">
            {site.name} — {site.tagline}
          </p>
          <p className="m-0 text-[14.5px] text-[#F7F3EA]/60">{legalRow}</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <a href={telHref} className="text-base text-[#F7F3EA]/85 no-underline hover:text-white">
            Telefono: {phone}
          </a>
          <a href={waGenerico} className="text-base text-[#F7F3EA]/85 no-underline hover:text-white">
            WhatsApp
          </a>
          {hasEmail && (
            <a href={emailHref} className="text-base text-[#F7F3EA]/85 no-underline hover:text-white">
              {email}
            </a>
          )}
          <Link
            to="/privacy"
            className="mt-1.5 text-[13.5px] text-[#F7F3EA]/45 no-underline hover:text-[#F7F3EA]/70"
          >
            Privacy e Cookie policy — pagina in preparazione
          </Link>
        </div>
      </div>
    </footer>
  );
}