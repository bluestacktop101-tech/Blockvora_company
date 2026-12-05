import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Gem, Watch } from "lucide-react";

export function LuxvoraFeature() {
  return (
    <section aria-labelledby="luxvora-feature" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div>
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">Our product · In development</p>
          <h2 id="luxvora-feature" className="font-display mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Luxvora. Own the extraordinary.</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-zinc-600">Blockvora’s proprietary real-world asset protocol is designed to connect high-value physical assets with transparent digital ownership, starting with Swiss real estate.</p>
          <Link to="/luxvora" className="mt-6 inline-flex items-center gap-2 rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800">Explore Luxvora <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
          <p className="text-xs font-medium tracking-widest text-zinc-500 uppercase">Asset strategy</p>
          {[{ Icon: Building2, name: "Swiss real estate", stage: "Initial MVP" }, { Icon: Watch, name: "Luxury watches", stage: "Planned" }, { Icon: Gem, name: "Fine jewelry", stage: "Planned" }].map(({ Icon, name, stage }) => (
            <div key={name} className="mt-4 flex items-center gap-3 border-t border-zinc-200 pt-4"><Icon className="size-5 shrink-0 text-blue-700" aria-hidden="true" /><span className="flex-1 font-medium">{name}</span><span className="text-xs text-zinc-600">{stage}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
