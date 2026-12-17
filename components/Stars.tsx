type Props = { rating: number; className?: string };

export default function Stars({ rating, className = "" }: Props) {
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;

  return (
    <span
      className={`text-accent ${className}`}
      aria-label={`Rated ${rating} out of 5`}
    >
      {"★".repeat(full)}
      {half && "½"}
    </span>
  );
}