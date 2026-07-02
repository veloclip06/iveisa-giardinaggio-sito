import { site } from "@/content/site";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/whatsapp";

export function useContactLinks() {
  const { phone, whatsapp, waMessages } = site;
  return {
    phone,
    telHref: buildTelHref(phone),
    email: site.email,
    emailHref: site.email ? `mailto:${site.email}` : "",
    hasEmail: site.email.length > 0,
    waGenerico: buildWhatsAppUrl(whatsapp, waMessages.generico),
    waManutenzione: buildWhatsAppUrl(whatsapp, waMessages.manutenzione),
    waSecondeCase: buildWhatsAppUrl(whatsapp, waMessages.secondeCase),
    legalRow: `${site.legalName} · P.IVA ${site.piva} · ${site.city}`,
  };
}