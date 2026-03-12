"use client";

import { ActionItem } from "./ActionPlanSection";

interface SummaryProps {
  businessName: string;
  industry: string;
  targetDescription: string;
  services: string[];
  revenueStreams: string[];
  advantages: string[];
  actions: ActionItem[];
}

export default function SummarySection({
  businessName,
  industry,
  targetDescription,
  services,
  revenueStreams,
  advantages,
  actions,
}: SummaryProps) {
  const hasContent =
    businessName ||
    services.length > 0 ||
    revenueStreams.length > 0 ||
    advantages.length > 0 ||
    actions.length > 0;

  if (!hasContent) {
    return (
      <section className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
        <p className="text-sm text-slate-400">
          Fill in the sections above to see your business plan summary here.
        </p>
      </section>
    );
  }

  const exportText = [
    `BUSINESS PLAN: ${businessName || "Untitled"}`,
    industry ? `Industry: ${industry}` : "",
    targetDescription ? `\nNeeds:\n${targetDescription}` : "",
    services.length > 0
      ? `\nSERVICES:\n${services.map((s) => `- ${s}`).join("\n")}`
      : "",
    revenueStreams.length > 0
      ? `\nREVENUE STREAMS:\n${revenueStreams.map((r) => `- ${r}`).join("\n")}`
      : "",
    advantages.length > 0
      ? `\nCOMPETITIVE ADVANTAGES:\n${advantages.map((a) => `- ${a}`).join("\n")}`
      : "",
    actions.length > 0
      ? `\nACTION PLAN:\n${actions.map((a) => `[${a.priority.toUpperCase()}]${a.done ? " [DONE]" : ""} ${a.text}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(exportText);
  };

  return (
    <section className="rounded-xl border border-brand-200 bg-brand-50 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-brand-800">Plan Summary</h2>
        <button
          onClick={copyToClipboard}
          className="rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-brand-500 transition-colors"
        >
          Copy to Clipboard
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {businessName && (
          <div>
            <h3 className="text-sm font-semibold text-brand-700">
              {businessName}
              {industry && (
                <span className="ml-2 font-normal text-brand-500">
                  ({industry})
                </span>
              )}
            </h3>
            {targetDescription && (
              <p className="mt-1 text-sm text-slate-600">
                {targetDescription}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {services.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                Services ({services.length})
              </h4>
              <ul className="mt-1 space-y-1">
                {services.map((s, i) => (
                  <li key={i} className="text-sm text-slate-700">
                    &bull; {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {revenueStreams.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                Revenue ({revenueStreams.length})
              </h4>
              <ul className="mt-1 space-y-1">
                {revenueStreams.map((r, i) => (
                  <li key={i} className="text-sm text-slate-700">
                    &bull; {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {advantages.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-violet-600">
                Advantages ({advantages.length})
              </h4>
              <ul className="mt-1 space-y-1">
                {advantages.map((a, i) => (
                  <li key={i} className="text-sm text-slate-700">
                    &bull; {a}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {actions.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Action Items ({actions.filter((a) => a.done).length}/
              {actions.length} done)
            </h4>
            <ul className="mt-1 space-y-1">
              {actions.map((a, i) => (
                <li
                  key={i}
                  className={`text-sm ${a.done ? "line-through text-slate-400" : "text-slate-700"}`}
                >
                  [{a.priority.charAt(0).toUpperCase()}] {a.text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
