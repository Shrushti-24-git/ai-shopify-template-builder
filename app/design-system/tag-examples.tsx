"use client";

import { useState } from "react";
import { Tag } from "@/components/ui";

const initialTags = [
  { label: "Landing", tone: "coral" as const },
  { label: "New", tone: "green" as const },
  { label: "Premium", tone: "purple" as const },
];

export function TagExamples() {
  const [tags, setTags] = useState(initialTags);

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Tag
          key={tag.label}
          tone={tag.tone}
          onRemove={() =>
            setTags((current) =>
              current.filter((item) => item.label !== tag.label),
            )
          }
        >
          {tag.label}
        </Tag>
      ))}
    </div>
  );
}
