import type { ReactNode } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Variant = "primary" | "compact" | "header";

const variants: Record<Variant, string> = {
  primary:
    "inline-flex items-center gap-2.5 bg-whatsapp text-white font-bold text-lg px-[30px] py-4 rounded-[10px] min-h-[52px] transition hover:bg-whatsapp-hover hover:-translate-y-px",
  compact:
    "inline-flex items-center gap-2 bg-whatsapp text-white font-bold text-[17px] px-[26px] py-[15px] rounded-[10px] min-h-12 transition hover:bg-whatsapp-hover",
  header:
    "inline-flex items-center gap-2 bg-whatsapp text-white font-bold text-[15px] sm:text-base px-3 sm:px-[18px] py-[11px] rounded-[10px] min-h-11 whitespace-nowrap transition hover:bg-whatsapp-hover",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function WhatsAppButton({ href, children, variant = "primary", className = "" }: Props) {
  const iconSize = variant === "header" ? 18 : variant === "compact" ? 19 : 20;
  return (
    <a href={href} className={`${variants[variant]} ${className}`}>
      <WhatsAppIcon size={iconSize} />
      {children}
    </a>
  );
}