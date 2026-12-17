type Props = { title: string; className?: string };

export default function PosterTile({ title, className = "" }: Props) {
  return (
    <div
      className={`relative aspect-[2/3] overflow-hidden rounded-[3px] bg-surface ring-1 ring-border ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/15" />
      <span className="absolute inset-0 flex items-center justify-center p-2 text-center font-display text-sm italic text-muted">
        {title}
      </span>
    </div>
  );
}