// src/components/SectionTitle.tsx
import React from "react";

export function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-2xl md:text-3xl font-semibold mb-4">
      {children}
    </h2>
  );
}
