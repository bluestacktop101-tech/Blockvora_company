import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { DocumentLibrary } from "@/components/docs/DocumentLibrary";
import { pageHead } from "@/lib/seo";

const description =
  "Public Blockvora and Luxvora documentation, including the company profile, product publications, tokenomics and technical overviews.";

export const Route = createFileRoute("/docs/")({
  head: () =>
    pageHead({
      title: "Documentation",
      description,
      path: "/docs",
    }),
  component: DocsPage,
});

function DocsPage() {
  return (
    <div className="bg-white text-zinc-950">
      <section className="border-b border-zinc-200 bg-zinc-950 text-white">
        <Container className="py-16 sm:py-24">
          <p className="text-xs font-semibold tracking-widest text-blue-300 uppercase">
            Blockvora / Resources
          </p>
          <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
            Documentation
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-300">{description}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Luxvora is Blockvora’s proprietary real-world asset protocol, currently under
            development. The initial market is Swiss mixed-use real estate, with planned expansion
            to luxury watches and fine jewelry. Target networks are Ethereum and Arbitrum.
            Settlement is planned in USDC and USDT. The native protocol token, LUXV, has a fixed
            maximum supply of 1,000,000,000. A controlled secondary marketplace, governance, staking
            and asset-backed lending are planned capabilities, not live products.
          </p>
          <Link
            to="/luxvora"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
          >
            Explore Luxvora
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Container>
      </section>
      <Container className="py-12 sm:py-16">
        <DocumentLibrary />
        <p className="mt-8 text-sm text-zinc-500">
          Publications describe the protocol under development. They do not report trading volume,
          contract addresses, partnerships, investment returns or a launch date.
        </p>
      </Container>
    </div>
  );
}
