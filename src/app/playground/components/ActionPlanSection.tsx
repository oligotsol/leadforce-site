"use client";

import { useState } from "react";

export interface ActionItem {
  text: string;
  priority: "high" | "medium" | "low";
  done: boolean;
}

interface ActionPlanProps {
  actions: ActionItem[];
  setActions: (actions: ActionItem[]) => void;
}

const priorityStyles = {
  high: "border-red-200 bg-red-50 text-red-700",
  medium: "border-amber-200 bg-amber-50 text-amber-700",
  low: "border-slate-200 bg-slate-50 text-slate-600",
};

const priorityLabels = { high: "High", medium: "Med", low: "Low" };

export default function ActionPlanSection({
  actions,
  setActions,
}: ActionPlanProps) {
  const [draft, setDraft] = useState("");
  const [priority, setPriority] = useState<ActionItem["priority"]>("medium");

  const addAction = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      setActions([...actions, { text: trimmed, priority, done: false }]);
      setDraft("");
    }
  };

  const toggleDone = (index: number) => {
    setActions(
      actions.map((a, i) => (i === index ? { ...a, done: !a.done } : a))
    );
  };

  const removeAction = (index: number) => {
    setActions(actions.filter((_, i) => i !== index));
  };

  const sorted = [...actions].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.priority] - order[b.priority];
  });

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Action Plan</h2>
      <p className="mt-1 text-sm text-slate-500">
        Turn your ideas into concrete next steps. Prioritize and check off as
        you go.
      </p>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addAction()}
          placeholder="e.g. Schedule discovery call with decision maker"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as ActionItem["priority"])
          }
          className="rounded-lg border border-slate-300 px-2 py-2 text-sm"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button
          onClick={addAction}
          className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
        >
          Add
        </button>
      </div>

      {sorted.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {sorted.map((action, i) => {
            const origIndex = actions.indexOf(action);
            return (
              <li
                key={i}
                className={`flex items-center gap-3 rounded-lg border p-3 transition-opacity ${
                  action.done ? "opacity-50" : ""
                } ${priorityStyles[action.priority]}`}
              >
                <input
                  type="checkbox"
                  checked={action.done}
                  onChange={() => toggleDone(origIndex)}
                  className="h-4 w-4 rounded border-slate-300"
                />
                <span
                  className={`flex-1 text-sm ${action.done ? "line-through" : ""}`}
                >
                  {action.text}
                </span>
                <span className="rounded-full px-2 py-0.5 text-xs font-medium border">
                  {priorityLabels[action.priority]}
                </span>
                <button
                  onClick={() => removeAction(origIndex)}
                  className="text-sm hover:opacity-60"
                  aria-label="Remove"
                >
                  &times;
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-4 text-sm italic text-slate-400">
          No action items yet. Add your first step above.
        </p>
      )}

      {actions.length > 0 && (
        <div className="mt-4 text-sm text-slate-500">
          {actions.filter((a) => a.done).length} of {actions.length} completed
        </div>
      )}
    </section>
  );
}
