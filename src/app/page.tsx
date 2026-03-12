import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Map Out What You Can Do{" "}
          <span className="text-brand-600">For Any Business</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Use our interactive Playground to identify services, revenue streams,
          competitive advantages, and build a clear action plan for any business
          opportunity.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/playground"
            className="rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 transition-colors"
          >
            Open the Playground
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3">
        {[
          {
            title: "Define Your Services",
            desc: "List out every service or product you can offer a business, from consulting to implementation.",
            icon: "1",
          },
          {
            title: "Map Revenue Streams",
            desc: "Identify pricing models, recurring revenue opportunities, and upsell paths.",
            icon: "2",
          },
          {
            title: "Build Your Action Plan",
            desc: "Turn your ideas into a concrete step-by-step plan with priorities and timelines.",
            icon: "3",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-700 font-bold">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold text-slate-900">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
