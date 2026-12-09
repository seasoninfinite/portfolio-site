"use client";

import { useState } from "react";

/** Drag-to-compare before/after screenshots (both 1600x1000). Keyboard and screen-reader friendly via a native range input. */
export function BeforeAfter({ before, after, name }: { before: string; after: string; name: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="ba" style={{ ["--pos" as string]: `${pos}%` }}>
      <div className="ba__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={`${name} website after the rebuild`} width={1600} height={1000} loading="lazy" />
        <div className="ba__before" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={before} alt="" width={1600} height={1000} loading="lazy" />
        </div>
        <span className="ba__label ba__label--l">Before</span>
        <span className="ba__label ba__label--r">After</span>
        <div className="ba__handle" aria-hidden>
          <span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <input
          className="ba__range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare the old and new ${name} websites`}
        />
      </div>
      <figcaption className="ba__cap">Drag to compare: the old WordPress site, and the new one.</figcaption>
    </figure>
  );
}
