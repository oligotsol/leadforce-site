"use client";

import { useState } from "react";
import BusinessInfoSection from "./components/BusinessInfoSection";
import EditableList from "./components/EditableList";
import ActionPlanSection, {
  ActionItem,
} from "./components/ActionPlanSection";
import SummarySection from "./components/SummarySection";

export default function PlaygroundPage() {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [targetDescription, setTargetDescription] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [revenueStreams, setRevenueStreams] = useState<string[]>([]);
  const [advantages, setAdvantages] = useState<string[]>([]);
  const [actions, setActions] = useState<ActionItem[]>([]);

  const resetAll = () => {
    setBusinessName("");
    setIndustry("");
    setTargetDescription("");
    setServices([]);
    setRevenueStreams([]);
    setAdvantages([]);
    setActions([]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Business Planning Playground
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Map out everything you can do for a business — services, revenue
            models, competitive edges, and a prioritized action plan.
          </p>
        </div>
        <button
          onClick={resetAll}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 transition-colors"
        >
          Reset All
        </button>
      </div>

      <div className="space-y-6">
        {/* Step 1: Business Overview */}
        <BusinessInfoSection
          businessName={businessName}
          setBusinessName={setBusinessName}
          industry={industry}
          setIndustry={setIndustry}
          targetDescription={targetDescription}
          setTargetDescription={setTargetDescription}
        />

        {/* Step 2: Services You Can Offer */}
        <EditableList
          title="Services You Can Offer"
          subtitle="What services, products, or solutions can you provide to this business?"
          items={services}
          setItems={setServices}
          placeholder="e.g. Website Redesign, SEO Audit, CRM Setup"
          accentColor="brand"
        />

        {/* Step 3: Revenue Streams */}
        <EditableList
          title="Revenue Streams"
          subtitle="How will you make money? Think retainers, project fees, commissions, licensing."
          items={revenueStreams}
          setItems={setRevenueStreams}
          placeholder="e.g. Monthly retainer ($2k/mo), Per-project fee"
          accentColor="emerald"
        />

        {/* Step 4: Competitive Advantages */}
        <EditableList
          title="Your Competitive Advantages"
          subtitle="What makes you the right choice? Industry expertise, unique tools, speed, pricing?"
          items={advantages}
          setItems={setAdvantages}
          placeholder="e.g. 10+ years in healthcare SaaS"
          accentColor="violet"
        />

        {/* Step 5: Action Plan */}
        <ActionPlanSection actions={actions} setActions={setActions} />

        {/* Summary */}
        <SummarySection
          businessName={businessName}
          industry={industry}
          targetDescription={targetDescription}
          services={services}
          revenueStreams={revenueStreams}
          advantages={advantages}
          actions={actions}
        />
      </div>
    </div>
  );
}
