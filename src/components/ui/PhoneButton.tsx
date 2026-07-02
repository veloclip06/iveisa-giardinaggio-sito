import type { ReactNode } from "react";

type Variant = "outline" | "outline-light" | "sticky";

const variants: Record<Variant, string> = {
  outline:
    "inline-flex items-center gap-2 border-[1.6px] border-blu text-blu font-semibold text-[17px] px-6 py-3.5 rounded-[10px] min-h-[52px] transition hover:bg-blu hover:text-cream",
  "outline-light":
    "inline-flex items-center gap-2 border-[1.6px] border-cream/65 text-cream font-semibold text-[17px] px-6 py-3.5 rounded-[10px] min-h-[52px] transition hover:bg-cream/10",
  sticky:
    "flex flex-1 items-center justify-center border-[1.6px] border-blu text-blu font-bold text-[16.5px] px-2.5 py-[13px] rounded-[10px] min-h-12",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function PhoneButton({ href, children, variant = "outline", className = "" }: Props) {
  return (
    <a href={href} className={`${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}