"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

/** Acordeón real de preguntas frecuentes — reemplaza la lista plana de h3+p. */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="overflow-hidden rounded-2xl border border-border bg-surface">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-foreground"
            >
              {item.question}
              <Plus
                className={`h-4 w-4 shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                aria-hidden="true"
              />
            </button>
            <div
              style={{
                maxHeight: isOpen ? "240px" : "0px",
                transition: "max-height 320ms cubic-bezier(0.22,1,0.36,1)",
              }}
              className="overflow-hidden"
            >
              <p className="px-5 pb-4 text-sm text-muted-foreground">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
