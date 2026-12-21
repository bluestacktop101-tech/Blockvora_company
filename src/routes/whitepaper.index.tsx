import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/common/Container";
import { WhitepaperSubscribe } from "@/components/marketing/WhitepaperSubscribe";
import { pageHead } from "@/lib/seo";

const description =
  "Request the Luxvora whitepaper. Blockvora will email a private download link, available for 15 minutes.";

export const Route = createFileRoute("/whitepaper/")({
  head: () => pageHead({ title: "Luxvora Whitepaper", description, path: "/whitepaper" }),
  component: WhitepaperPage,
});

function WhitepaperPage() {
  return (
    <div className="bg-white text-zinc-950">
      <Container className="py-16 sm:py-24" size="narrow">
        <div className="whitepaper-subscribe-slot">
          <WhitepaperSubscribe />
        </div>
        <p className="mt-8 text-sm leading-relaxed text-zinc-600">
          Luxvora is Blockvora’s proprietary real-world asset protocol, currently under development.
          The whitepaper describes the protocol. It does not report trading volume, contract
          addresses, partnerships, investment returns or a launch date.
        </p>
      </Container>
    </div>
  );
}
