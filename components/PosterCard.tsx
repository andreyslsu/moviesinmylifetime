import Link from "next/link";
import PosterTile from "./PosterTile";
import Stars from "./Stars";

type Props = {
  title: string;
  year: number;
  href: string;
  rating?: number;
  rewatch?: boolean;
};

export default function PosterCard({ title, year, href, rating, rewatch }: Props) {
  return (
    <Link href={href} title={`${title} (${year})`} className="group block">
      <PosterTile
        title={title}
        className="transition-shadow group-hover:ring-2 group-hover:ring-accent"
      />
      {(rating !== undefined || rewatch) && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[0.7rem]">
          {rating !== undefined && <Stars rating={rating} />}
          {rewatch && (
            <span className="text-muted" title="Rewatch" aria-label="Rewatch">
              ↻
            </span>
          )}
        </p>
      )}
    </Link>
  );
}