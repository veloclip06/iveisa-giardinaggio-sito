type Props = {
  name: string;
  title: string;
  size?: number;
  className?: string;
};

export function ServiceIcon({ name, title, size = 28, className = "" }: Props) {
  return (
    <img
      src={`/icons/${name}.svg`}
      alt={`Icona servizio: ${title}`}
      width={size}
      height={size}
      loading="lazy"
      className={className}
    />
  );
}