import { useState, type FormEvent } from "react";
import { subscribeForWhitepaper } from "@/lib/whitepaper-functions";
import { cn } from "@/lib/utils";

export function WhitepaperSubscribe({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("sending");
    try {
      await subscribeForWhitepaper({ data: { email, company } });
      setStatus("sent");
    } catch (caught) {
      setStatus("idle");
      setError(caught instanceof Error ? caught.message : "Could not subscribe.");
    }
  }

  if (status === "sent") {
    return (
      <div className={cn("rounded-xl border border-zinc-200 bg-zinc-50 p-5", className)}>
        <p className="font-medium text-zinc-950">Check your email</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          We sent the Luxvora whitepaper link to {email}. The link is available for 15 minutes.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("space-y-3", className)}>
      {compact ? null : (
        <div>
          <p className="text-xs font-semibold tracking-widest text-blue-700 uppercase">Whitepaper</p>
          <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Get the Luxvora whitepaper
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
            Subscribe with your email. We will send the whitepaper link. The link is available for 15
            minutes.
          </p>
        </div>
      )}
      <div className={cn("flex flex-col gap-3", compact ? "sm:flex-row" : "sm:flex-row sm:items-end")}>
        <label className="min-w-0 flex-1 text-sm font-medium text-zinc-800">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          />
        </label>
        <label className="hidden" aria-hidden="true">
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </label>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Subscribe"}
        </button>
      </div>
      {compact ? (
        <p className="text-xs leading-relaxed text-zinc-500">
          We email the whitepaper link. It stays available for 15 minutes.
        </p>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </form>
  );
}
