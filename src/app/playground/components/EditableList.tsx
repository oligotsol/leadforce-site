"use client";

import { useState } from "react";

interface EditableListProps {
  title: string;
  subtitle: string;
  items: string[];
  setItems: (items: string[]) => void;
  placeholder: string;
  accentColor?: string;
}

export default function EditableList({
  title,
  subtitle,
  items,
  setItems,
  placeholder,
  accentColor = "brand",
}: EditableListProps) {
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const trimmed = draft.trim();
    if (trimmed && !items.includes(trimmed)) {
      setItems([...items, trimmed]);
      setDraft("");
    }
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const colorMap: Record<string, { bg: string; text: string; ring: string; badge: string; badgeText: string }> = {
    brand: {
      bg: "focus:border-brand-500",
      text: "text-brand-700",
      ring: "focus:ring-brand-500",
      badge: "bg-brand-50 border-brand-200",
      badgeText: "text-brand-700",
    },
    emerald: {
      bg: "focus:border-emerald-500",
      text: "text-emerald-700",
      ring: "focus:ring-emerald-500",
      badge: "bg-emerald-50 border-emerald-200",
      badgeText: "text-emerald-700",
    },
    amber: {
      bg: "focus:border-amber-500",
      text: "text-amber-700",
      ring: "focus:ring-amber-500",
      badge: "bg-amber-50 border-amber-200",
      badgeText: "text-amber-700",
    },
    violet: {
      bg: "focus:border-violet-500",
      text: "text-violet-700",
      ring: "focus:ring-violet-500",
      badge: "bg-violet-50 border-violet-200",
      badgeText: "text-violet-700",
    },
  };

  const c = colorMap[accentColor] || colorMap.brand;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className={`text-lg font-semibold ${c.text}`}>{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          placeholder={placeholder}
          className={`flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm ${c.bg} focus:outline-none ${c.ring}`}
        />
        <button
          onClick={addItem}
          className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
        >
          Add
        </button>
      </div>

      {items.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((item, i) => (
            <span
              key={i}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm ${c.badge} ${c.badgeText}`}
            >
              {item}
              <button
                onClick={() => removeItem(i)}
                className="ml-1 hover:opacity-60"
                aria-label={`Remove ${item}`}
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      )}

      {items.length === 0 && (
        <p className="mt-4 text-sm italic text-slate-400">
          No items yet. Add your first one above.
        </p>
      )}
    </section>
  );
}
