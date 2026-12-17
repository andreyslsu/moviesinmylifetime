import Link from "next/link";

type Props = { title: string; href?: string; linkLabel?: string };

export default function SectionHeader({ title, href, linkLabel = "More" }: Props) {
  return (
    <div className="mb-4 flex items-baseline justify-between border-b border-border pb-2">
      <h2 className="label">{title}</h2>
      {href && (
        <Link href={href} className="label transition-colors hover:text-foreground">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}