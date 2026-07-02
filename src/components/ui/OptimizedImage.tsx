type ImageSources = {
  avif?: string;
  webp?: string;
  fallback: string;
};

type Props = {
  sources: ImageSources;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
};

export function OptimizedImage({ sources, alt, className = "", loading = "lazy" }: Props) {
  const { avif, webp, fallback } = sources;
  if (!avif && !webp) {
    return (
      <img src={fallback} alt={alt} loading={loading} className={className} />
    );
  }
  return (
    <picture>
      {avif ? <source srcSet={avif} type="image/avif" /> : null}
      {webp ? <source srcSet={webp} type="image/webp" /> : null}
      <img src={fallback} alt={alt} loading={loading} className={className} />
    </picture>
  );
}

export function parseImagePath(path: string): ImageSources {
  if (!path) return { fallback: "" };
  const base = path.replace(/\.(jpe?g|png|webp|avif)$/i, "");
  return {
    avif: `${base}.avif`,
    webp: `${base}.webp`,
    fallback: path.match(/\.(webp|avif)$/i) ? path : `${base}.webp`,
  };
}