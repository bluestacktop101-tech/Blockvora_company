import { useState, type FormEvent } from "react";
import { subscribeForWhitepaper } from "@/lib/whitepaper-functions";
import { siteConfig } from "@/config/site";
import { useIsMobileOs } from "@/lib/use-mobile-os";
import { cn } from "@/lib/utils";

const fieldClass =
  "mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-600";

export function WhitepaperSubscribe({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const mobileOs = useIsMobileOs();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!compact && !consent) {
      setError("Please confirm that Blockvora may email you the whitepaper.");
      return;
    }
    setStatus("sending");
    try {
      await subscribeForWhitepaper({
        data: { name, email, organization, website },
      });
      setStatus("sent");
    } catch (caught) {
      setStatus("idle");
      setError(caught instanceof Error ? caught.message : "Could not submit the form.");
    }
  }

  if (mobileOs) return null;

  if (status === "sent") {
    return (
      <div className={cn("whitepaper-subscribe rounded-xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8", className)}>
        <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">Request received</p>
        <p className="mt-3 text-xl font-semibold tracking-tight text-zinc-950">Check your email</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          {siteConfig.name} sent a private Luxvora whitepaper link to {email}. The link is available
          for 15 minutes. If it is not in your inbox, check spam or write to {siteConfig.email}.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "whitepaper-subscribe",
        compact ? "space-y-3" : "space-y-5 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8",
        className,
      )}
      noValidate={false}
    >
      {compact ? (
        <div>
          <p className="text-sm font-medium text-zinc-950">Request the Luxvora whitepaper</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500">
            Enter your work email. {siteConfig.name} will send a private download link, available for
            15 minutes.
          </p>
        </div>
      ) : (
        <div>
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">Whitepaper request</p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Request the Luxvora whitepaper
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
            Complete this form and {siteConfig.name} will email a private whitepaper link to the
            address you provide. The link is available for 15 minutes.
          </p>
        </div>
      )}

      {compact ? null : (
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-zinc-800">
            Full name
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Alex Meier"
              className={fieldClass}
            />
          </label>
          <label className="text-sm font-medium text-zinc-800">
            Company
            <input
              type="text"
              name="organization"
              autoComplete="organization"
              required
              value={organization}
              onChange={(event) => setOrganization(event.target.value)}
              placeholder="Company name"
              className={fieldClass}
            />
          </label>
        </div>
      )}

      <div className={cn("flex flex-col gap-3", compact ? "sm:flex-row sm:items-end" : "")}>
        <label className="min-w-0 flex-1 text-sm font-medium text-zinc-800">
          Work email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@company.com"
            className={fieldClass}
          />
        </label>
        {compact ? (
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Request whitepaper"}
          </button>
        ) : null}
      </div>

      <label className="hidden" aria-hidden="true">
        Website
        <input
          tabIndex={-1}
          autoComplete="off"
          name="website"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </label>

      {compact ? null : (
        <>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600">
            <input
              type="checkbox"
              name="consent"
              required
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-1 size-4 rounded border-zinc-300"
            />
            <span>
              I agree that {siteConfig.name} may use these details to email the Luxvora whitepaper.
              See the{" "}
              <a href="/privacy" className="font-medium text-zinc-950 underline-offset-4 hover:underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Request whitepaper"}
          </button>
        </>
      )}

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </form>
  );
}
