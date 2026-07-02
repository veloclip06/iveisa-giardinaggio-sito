export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildTelHref(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}