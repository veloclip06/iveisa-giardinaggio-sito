type Props = {
  caption: string;
  alt: string;
  className?: string;
};

export function PlaceholderBlock({ caption, alt, className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex aspect-[4/3] flex-col items-center justify-center gap-2.5 rounded-2xl border border-dashed border-[#CFC5B0] bg-[repeating-linear-gradient(135deg,#F0EBE0_0_12px,#F6F2E9_12px_24px)] p-6 text-center ${className}`}
    >
      <span className="rounded-md border border-border bg-[#FFFDF9] px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-[#7A7260]">
        Foto in arrivo
      </span>
      <span className="max-w-[36ch] font-mono text-[12.5px] leading-relaxed text-placeholder">
        {caption}
      </span>
    </div>
  );
}