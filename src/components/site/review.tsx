import Link from "next/link";

export function Stars({ n, label = true }: { n: number; label?: boolean }) {
  return (
    <div className="stars" role="img" aria-label={label ? `${n} out of 5 stars` : undefined}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2.8l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.36l-5.7 3 1.09-6.35-4.62-4.5 6.38-.93z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewCard({
  quote,
  name,
  role,
  stars,
  href,
  hrefLabel = "See the site",
  highlight,
}: {
  quote: string;
  name: string;
  role: string;
  stars?: number;
  href?: string;
  hrefLabel?: string;
  highlight?: boolean;
}) {
  return (
    <figure className={`review${highlight ? " review--hl" : ""}`} data-reveal>
      {stars ? <Stars n={stars} /> : null}
      <blockquote>&ldquo;{quote}&rdquo;</blockquote>
      <figcaption>
        <strong>{name}</strong>
        {role}
        {href ? (
          <>
            {" · "}
            <Link href={href} style={{ textDecorationThickness: 2 }}>
              {hrefLabel}
            </Link>
          </>
        ) : null}
      </figcaption>
    </figure>
  );
}
