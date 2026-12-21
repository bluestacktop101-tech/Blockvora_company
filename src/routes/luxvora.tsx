import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Gem, Watch } from "lucide-react";
import { Container } from "@/components/common/Container";
import { WhitepaperSubscribe } from "@/components/marketing/WhitepaperSubscribe";
import { useIsMobileOs } from "@/lib/use-mobile-os";
import { luxvoraArticles } from "@/content/blog";
import { pageHead } from "@/lib/seo";

function articleMonth(iso: string) {
  const [year, month] = iso.split("-");
  const name = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(Number(year), Number(month) - 1, 1)),
  );
  return `${name} ${year}`;
}

const description =
  "Luxvora is Blockvora’s proprietary real-world asset protocol, designed for fractional ownership, compliant settlement and controlled asset transfers.";
export const Route = createFileRoute("/luxvora")({
  head: () => pageHead({ title: "Luxvora Protocol", description, path: "/luxvora" }),
  component: LuxvoraPage,
});
const modules = [
  ["Asset registry", "Asset identity, documentation, valuation and category-specific policies."],
  [
    "Tokenization & ownership",
    "Restricted digital units reconciled against the legally recognized ownership record.",
  ],
  [
    "Compliance",
    "Identity, eligibility and transfer restrictions applied throughout the asset lifecycle.",
  ],
  [
    "Settlement",
    "Planned USDC and USDT payment workflows with reconciliation and exception handling.",
  ],
  [
    "Distributions",
    "Funded, ownership-based allocations, including planned quarterly property distributions.",
  ],
  [
    "Exchange & custody",
    "Controlled secondary transfers, physical asset custody coordination and digital custody options.",
  ],
];
const phases = [
  [
    "Protocol foundation",
    "Asset registry, ownership records, compliance and security architecture.",
  ],
  [
    "Swiss real estate MVP",
    "Mixed-use property onboarding, fractional ownership and primary settlement.",
  ],
  ["Marketplace expansion", "Controlled resale, portfolio reporting and quarterly distributions."],
  ["LUXV ecosystem", "Token utility, vesting, governance and funded staking incentives."],
  ["Multi-asset expansion", "Luxury watches and fine jewelry with category-specific custody."],
  ["Cross-chain expansion", "Ethereum and Arbitrum interoperability with supply reconciliation."],
  ["RWA-backed lending", "Collateral valuation, enforceable security interests and risk controls."],
];
function LuxvoraPage() {
  const mobileOs = useIsMobileOs();
  return (
    <div className="bg-white text-zinc-950">
      <section className="border-b border-zinc-200 bg-zinc-950 text-white">
        <Container className="py-16 sm:py-24">
          <p className="text-xs font-semibold tracking-widest text-blue-300 uppercase">
            Blockvora · Proprietary product · In development
          </p>
          <h1 className="font-display mt-5 max-w-3xl text-5xl font-semibold tracking-tight sm:text-7xl">
            Luxvora<span className="block text-zinc-300">Own the extraordinary.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-zinc-950 hover:bg-zinc-200"
            >
              Discuss Luxvora <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="#roadmap"
              className="rounded-md border border-zinc-600 px-5 py-3 text-sm font-medium hover:bg-zinc-800"
            >
              Product roadmap
            </a>
            <Link
              to="/whitepaper"
              className="rounded-md border border-zinc-600 px-5 py-3 text-sm font-medium hover:bg-zinc-800"
            >
              Whitepaper
            </Link>
          </div>
        </Container>
      </section>
      <Container className="py-14 sm:py-20">
        <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">
          Asset strategy
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold">
          One protocol. Multiple asset classes.
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              Icon: Building2,
              title: "Swiss real estate",
              stage: "Initial MVP",
              body: "Mixed-use properties, direct fractional ownership and planned rental distributions.",
            },
            {
              Icon: Watch,
              title: "Luxury watches",
              stage: "Planned",
              body: "Authenticated assets, provenance and specialist physical custody.",
            },
            {
              Icon: Gem,
              title: "Fine jewelry",
              stage: "Planned",
              body: "Documented appraisal, ownership records and category-specific custody.",
            },
          ].map(({ Icon, title, stage, body }) => (
            <article key={title} className="rounded-xl border border-zinc-200 p-6">
              <Icon className="size-7 text-blue-700" aria-hidden="true" />
              <p className="mt-4 text-xs text-zinc-500">{stage}</p>
              <h3 className="mt-1 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-zinc-600">
          Digital tokens do not independently transfer Swiss land title. The ownership workflow must
          satisfy applicable legal formalities and reconcile on-chain records with legally
          recognized ownership.
        </p>
      </Container>
      <section className="border-y border-zinc-200 bg-zinc-50">
        <Container className="py-14 sm:py-20">
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">
            Protocol architecture
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold">
            Infrastructure for the asset lifecycle
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(([title, body]) => (
              <article key={title} className="rounded-xl border border-zinc-200 bg-white p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-zinc-600">
            Target networks: Ethereum and Arbitrum. Cross-chain transfers and lending are planned
            extensions.
          </p>
        </Container>
      </section>
      <Container className="py-14 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">
              Protocol token
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold">LUXV</h2>
            <p className="mt-4 leading-relaxed text-zinc-600">
              Designed for protocol fee utility, governance and funded ecosystem incentives. LUXV is
              separate from individual asset ownership tokens and does not confer ownership of
              physical assets or Blockvora equity.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 p-6">
            <p className="text-sm text-zinc-600">Fixed maximum supply</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums sm:text-4xl">1,000,000,000</p>
            <p className="mt-2 text-sm text-zinc-600">LUXV · Planned token model</p>
          </div>
        </div>
      </Container>
      <section id="roadmap" className="scroll-mt-24 border-y border-zinc-200 bg-zinc-50">
        <Container className="py-14 sm:py-20">
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">
            Development roadmap
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold">
            From foundation to multi-asset infrastructure
          </h2>
          <ol className="mt-8 divide-y divide-zinc-200">
            {phases.map(([title, body], i) => (
              <li key={title} className="grid gap-2 py-5 sm:grid-cols-[4rem_1fr_2fr]">
                <span className="font-mono text-sm text-blue-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-zinc-600">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-zinc-600">
            Milestones are planned, subject to engineering, security and applicable legal
            requirements.
          </p>
        </Container>
      </section>
      <section className="border-t border-zinc-200">
        <Container className="py-14 sm:py-20">
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">Articles</p>
          <h2 className="font-display mt-3 text-3xl font-semibold">Read the Luxvora series</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {luxvoraArticles().map((post) => (
              <li key={post.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="block h-full overflow-hidden rounded-xl border border-zinc-200 hover:border-zinc-400"
                >
                  {post.image ? (
                    <img
                      src={post.image.src}
                      alt={post.image.alt}
                      className="aspect-video w-full object-cover"
                    />
                  ) : null}
                  <div className="p-6">
                    <p className="text-xs text-zinc-500">
                      {articleMonth(post.date)} · {post.category}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">{post.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">{post.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      {mobileOs ? null : (
        <section className="whitepaper-subscribe-slot border-t border-zinc-200 bg-zinc-50">
          <Container className="py-14 sm:py-20">
            <WhitepaperSubscribe />
          </Container>
        </section>
      )}
      <Container className="py-14">
        <h2 className="font-display text-3xl font-semibold">Build with Blockvora</h2>
        <p className="mt-3 max-w-xl text-zinc-600">
          Explore engineering opportunities or discuss product collaboration with our team.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            to="/careers"
            className="rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
          >
            View careers
          </Link>
          <Link
            to="/contact"
            className="rounded-md border border-zinc-300 px-5 py-3 text-sm font-medium hover:bg-zinc-50"
          >
            Contact us
          </Link>
        </div>
      </Container>
    </div>
  );
}
