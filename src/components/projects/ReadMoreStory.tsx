"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface ReadMoreStoryProps {
  paragraphs: string[];
  className?: string;
}

export function ReadMoreStory({ paragraphs, className = "" }: ReadMoreStoryProps) {
  const [expanded, setExpanded] = useState(false);

  if (paragraphs.length === 0) return null;

  const first = paragraphs[0];
  const needsCollapse = paragraphs.length > 1 || first.length > 260;

  return (
    <div className={`space-y-4 ${className}`}>
      {expanded || !needsCollapse ? (
        paragraphs.map((paragraph, idx) => (
          <p
            key={idx}
            className="type-body text-[#F6EFE6]/85 leading-relaxed"
          >
            {paragraph}
          </p>
        ))
      ) : (
        <p className="type-body text-[#F6EFE6]/85 leading-relaxed">
          {first.length > 260 ? `${first.slice(0, 255).trimEnd()}...` : first}
        </p>
      )}

      {needsCollapse && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-[13px] font-semibold text-[#DFB791] transition-colors hover:text-[#F6EFE6]"
        >
          <span>{expanded ? "Read less" : "Read more"}</span>
          {expanded ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
