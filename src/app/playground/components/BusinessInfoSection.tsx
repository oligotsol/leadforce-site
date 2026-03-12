"use client";

interface BusinessInfoProps {
  businessName: string;
  setBusinessName: (v: string) => void;
  industry: string;
  setIndustry: (v: string) => void;
  targetDescription: string;
  setTargetDescription: (v: string) => void;
}

export default function BusinessInfoSection({
  businessName,
  setBusinessName,
  industry,
  setIndustry,
  targetDescription,
  setTargetDescription,
}: BusinessInfoProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Business Overview
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Start by describing the business you want to serve.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Business / Client Name
          </label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Acme Corp"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Industry
          </label>
          <input
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="e.g. E-commerce, Healthcare, SaaS"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium text-slate-700">
          What does this business need help with?
        </label>
        <textarea
          value={targetDescription}
          onChange={(e) => setTargetDescription(e.target.value)}
          rows={3}
          placeholder="Describe their pain points, goals, or what you already know about their needs..."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
    </section>
  );
}
