import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { format } from "date-fns";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import setupSql from "../../supabase/migrations/20261116_admin_candidates.sql?raw";
import emailSetupSql from "../../supabase/migrations/20261225_candidate_email.sql?raw";
import {
  candidateStatusLabel,
  candidateStatuses,
  type Candidate,
  type CandidateStatus,
} from "@/lib/candidates";
import {
  adminLogin,
  adminLogout,
  deleteCandidate,
  getAdminSession,
  listAllCandidateEmails,
  listCandidateEmails,
  listCandidates,
  markCandidateEmailsRead,
  resumeUrl,
  sendCandidateEmail,
  updateCandidate,
  type CandidateEmailMessage,
} from "@/lib/admin-functions";
import {
  looksLikeHtml,
  sanitizeEmailHtml,
  toEmailHtml,
  wrapEmailHtml,
} from "@/lib/admin-email-html";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Candidates · Blockvora" },
      { name: "description", content: "Review career applications." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  loader: () => getAdminSession(),
  component: AdminPage,
});

function AdminPage() {
  const initial = Route.useLoaderData();
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(initial.authenticated);
  const [configured] = useState(initial.configured);
  const [tab, setTab] = useState<"candidates" | "history">("candidates");

  async function onLogin(password: string) {
    await adminLogin({ data: { password } });
    setAuthenticated(true);
    await router.invalidate();
  }

  async function onLogout() {
    await adminLogout();
    setAuthenticated(false);
    await router.invalidate();
  }

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-muted-foreground text-xs font-medium tracking-[0.16em] uppercase">
            Blockvora
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            {tab === "history" ? "Chat history" : "Candidates"}
          </h1>
        </div>
        {authenticated ? (
          <button
            type="button"
            onClick={() => void onLogout()}
            className="border-border hover:bg-secondary inline-flex min-h-10 items-center rounded-md border px-4 text-sm font-medium"
          >
            Sign out
          </button>
        ) : null}
      </header>

      {authenticated ? (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("candidates")}
              className={cn(
                "inline-flex min-h-10 items-center rounded-md border px-4 text-sm font-medium",
                tab === "candidates"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:bg-secondary",
              )}
            >
              Candidates
            </button>
            <button
              type="button"
              onClick={() => setTab("history")}
              className={cn(
                "inline-flex min-h-10 items-center rounded-md border px-4 text-sm font-medium",
                tab === "history"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:bg-secondary",
              )}
            >
              Chat history
            </button>
          </div>
          {tab === "history" ? <ChatHistoryDesk /> : <CandidateDesk />}
        </>
      ) : (
        <LoginPanel configured={configured} onLogin={onLogin} />
      )}
    </div>
  );
}

function LoginPanel({
  configured,
  onLogin,
}: {
  configured: boolean;
  onLogin: (password: string) => Promise<void>;
}) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await onLogin(password);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign in.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={(event) => void submit(event)}
      className="border-border bg-card mx-auto mt-16 max-w-md rounded-xl border p-6"
    >
      <h2 className="text-lg font-semibold">Sign in</h2>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        Review applications submitted from the careers page.
      </p>
      {configured ? null : (
        <p className="mt-4 text-sm text-red-600" role="alert">
          This deployment cannot see ADMIN_PASSWORD and ADMIN_SESSION_SECRET. Add both in
          the Vercel project environment variables, then redeploy. The secret must be at least 32
          characters.
        </p>
      )}
      <label htmlFor="admin-password" className="mt-5 block text-sm font-medium">
        Password
      </label>
      <input
        id="admin-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="border-border bg-background mt-2 w-full rounded-md border px-3 py-2.5 text-sm outline-none focus-visible:ring-2"
      />
      {error ? (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending || !configured}
        className="bg-foreground text-background mt-5 inline-flex min-h-10 items-center rounded-md px-4 text-sm font-medium disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

function CandidateDesk() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["admin-candidates"],
    queryFn: () => listCandidates(),
  });
  const [queryText, setQueryText] = useState("");
  const [statusFilter, setStatusFilter] = useState<CandidateStatus | "all">("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [osFilter, setOsFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "os-asc" | "os-desc">("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const candidates = query.data?.candidates ?? [];
  const roles = useMemo(() => {
    const names = new Set<string>();
    for (const candidate of candidates) {
      if (candidate.role) names.add(candidate.role);
    }
    return [...names].sort((a, b) => a.localeCompare(b));
  }, [candidates]);

  const operatingSystems = useMemo(() => {
    const names = new Set<string>();
    for (const candidate of candidates) {
      names.add(candidateOsLabel(candidate.applicantOs));
    }
    return [...names].sort((a, b) => a.localeCompare(b));
  }, [candidates]);

  const visible = candidates
    .filter((candidate) => {
      if (statusFilter !== "all" && candidate.status !== statusFilter) return false;
      if (roleFilter !== "all" && candidate.role !== roleFilter) return false;
      if (osFilter !== "all" && candidateOsLabel(candidate.applicantOs) !== osFilter) return false;
      const haystack = [
        candidate.name,
        candidate.email,
        candidate.role,
        candidate.workLocation,
        candidate.applicantOs,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(queryText.trim().toLowerCase());
    })
    .slice()
    .sort((left, right) => compareCandidates(left, right, sortBy));

  const selected = visible.find((candidate) => candidate.id === selectedId) ?? visible[0] ?? null;
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedId) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedId]);

  async function save(candidate: Candidate, status: CandidateStatus, notes: string) {
    setActionError(null);
    try {
      await updateCandidate({ data: { id: candidate.id, status, notes } });
      await queryClient.invalidateQueries({ queryKey: ["admin-candidates"] });
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Could not save.");
    }
  }

  async function remove(candidate: Candidate) {
    setActionError(null);
    try {
      await deleteCandidate({ data: { id: candidate.id } });
      setSelectedId(null);
      await queryClient.invalidateQueries({ queryKey: ["admin-candidates"] });
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Could not delete.");
    }
  }

  async function openResume(candidate: Candidate) {
    setActionError(null);
    try {
      const result = await resumeUrl({ data: { id: candidate.id } });
      window.open(result.url, "_blank", "noopener,noreferrer");
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Could not open the resume.");
    }
  }

  return (
    <div className="mt-8">
      {query.data?.needsMigration ? (
        <section className="border-border bg-card rounded-xl border p-5">
          <h2 className="text-sm font-semibold">One-time database setup</h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            {query.data.warning} Paste this into the Supabase SQL editor, run it, then check again.
            The first check stores the admin password from the server.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="bg-foreground text-background inline-flex min-h-9 items-center rounded-md px-3 text-sm font-medium"
              onClick={() => {
                void navigator.clipboard.writeText(setupSql).then(() => {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                });
              }}
            >
              {copied ? "Copied" : "Copy SQL"}
            </button>
            <a
              href="https://supabase.com/dashboard/project/omdcyfewrmcqflfxopqz/sql/new"
              target="_blank"
              rel="noreferrer"
              className="border-border inline-flex min-h-9 items-center rounded-md border px-3 text-sm font-medium"
            >
              Open SQL editor
            </a>
            <button
              type="button"
              onClick={() => void query.refetch()}
              className="border-border inline-flex min-h-9 items-center rounded-md border px-3 text-sm font-medium"
            >
              Check again
            </button>
          </div>
          <pre className="border-border bg-background mt-4 max-h-48 overflow-auto rounded-md border p-3 text-xs leading-relaxed">
            {setupSql}
          </pre>
        </section>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <input
          value={queryText}
          onChange={(event) => setQueryText(event.target.value)}
          placeholder="Search name, email, role"
          className="border-border bg-background h-10 min-w-56 flex-1 rounded-md border px-3 text-sm outline-none focus-visible:ring-2"
          aria-label="Search candidates"
        />
        <select
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
          className="border-border bg-background h-10 rounded-md border px-3 text-sm"
          aria-label="Filter by role"
        >
          <option value="all">All roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(event) => {
            const value = event.target.value;
            setStatusFilter(value === "all" ? "all" : (value as CandidateStatus));
          }}
          className="border-border bg-background h-10 rounded-md border px-3 text-sm"
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          {candidateStatuses.map((status) => (
            <option key={status} value={status}>
              {candidateStatusLabel[status]}
            </option>
          ))}
        </select>
        <select
          value={osFilter}
          onChange={(event) => setOsFilter(event.target.value)}
          className="border-border bg-background h-10 rounded-md border px-3 text-sm"
          aria-label="Filter by OS"
        >
          <option value="all">All OS</option>
          {operatingSystems.map((os) => (
            <option key={os} value={os}>
              {os}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(event) => {
            const value = event.target.value;
            if (value === "newest" || value === "oldest" || value === "os-asc" || value === "os-desc") {
              setSortBy(value);
            }
          }}
          className="border-border bg-background h-10 rounded-md border px-3 text-sm"
          aria-label="Sort candidates"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="os-asc">OS A to Z</option>
          <option value="os-desc">OS Z to A</option>
        </select>
        <p className="text-muted-foreground text-sm">
          {query.isLoading ? "Loading…" : `${visible.length} shown`}
        </p>
      </div>

      {query.error ? (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {query.error instanceof Error ? query.error.message : "Could not load candidates."}
        </p>
      ) : null}
      {actionError ? (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {actionError}
        </p>
      ) : null}

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,34rem)] lg:items-start">
        <ul className="border-border divide-border bg-card divide-y overflow-hidden rounded-xl border lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto">
          {visible.length === 0 && !query.isLoading ? (
            <li className="text-muted-foreground px-4 py-10 text-sm">No applications match.</li>
          ) : null}
          {visible.map((candidate) => (
            <li key={candidate.id}>
              <button
                type="button"
                onClick={() => setSelectedId(candidate.id)}
                className={cn(
                  "hover:bg-secondary/60 flex w-full items-start justify-between gap-3 px-4 py-3 text-left",
                  selected?.id === candidate.id && "bg-secondary",
                )}
              >
                <span>
                  <span className="block text-sm font-medium">{candidate.name}</span>
                  <span className="text-muted-foreground mt-0.5 block text-xs">
                    {candidate.role ?? "General application"} · {formatWhen(candidate.createdAt)}
                    {candidate.applicantOs ? ` · ${candidate.applicantOs}` : ""}
                    {walletLabel(candidate.walletInstalled)
                      ? ` · ${walletLabel(candidate.walletInstalled)}`
                      : ""}
                  </span>
                </span>
                <StatusBadge status={candidate.status} />
              </button>
            </li>
          ))}
        </ul>

        <div
          ref={detailRef}
          className="order-first lg:sticky lg:top-6 lg:order-none lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto"
        >
          {selected ? (
            <CandidateDetail
              key={selected.id}
              candidate={selected}
              canManage={query.data?.canManage === true}
              onSave={save}
              onDelete={remove}
              onResume={openResume}
            />
          ) : (
            <div className="border-border text-muted-foreground hidden rounded-xl border border-dashed p-6 text-sm lg:block">
              Select a candidate to review their application.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CandidateDetail({
  candidate,
  canManage,
  onSave,
  onDelete,
  onResume,
}: {
  candidate: Candidate;
  canManage: boolean;
  onSave: (candidate: Candidate, status: CandidateStatus, notes: string) => Promise<void>;
  onDelete: (candidate: Candidate) => Promise<void>;
  onResume: (candidate: Candidate) => Promise<void>;
}) {
  const [status, setStatus] = useState<CandidateStatus>(candidate.status);
  const [notes, setNotes] = useState(candidate.notes ?? "");
  const [pending, setPending] = useState<"save" | "delete" | "resume" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function run(kind: "save" | "delete" | "resume") {
    setPending(kind);
    try {
      if (kind === "save") await onSave(candidate, status, notes);
      if (kind === "delete") await onDelete(candidate);
      if (kind === "resume") await onResume(candidate);
    } finally {
      setPending(null);
    }
  }

  return (
    <article className="border-border bg-card h-fit rounded-xl border p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">{candidate.name}</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            {candidate.role ?? "General application"}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <dl className="mt-4 space-y-2 text-sm">
        <Row label="Email" value={candidate.email} href={`mailto:${candidate.email}`} />
        <Row label="Phone" value={candidate.phone} />
        <Row label="Location" value={candidate.workLocation} />
        <Row label="Telegram" value={candidate.telegram} />
        <Row label="LinkedIn" value={candidate.linkedin} href={candidate.linkedin} />
        <Row label="GitHub" value={candidate.github} href={candidate.github} />
        <Row label="Applied" value={formatWhen(candidate.createdAt)} />
        <Row label="IP" value={candidate.applicantIp} />
        <Row label="OS" value={candidate.applicantOs} />
        <Row label="Wallet" value={walletLabel(candidate.walletInstalled) || "—"} />
      </dl>

      <label htmlFor="candidate-status" className="mt-5 block text-sm font-medium">
        Status
      </label>
      <select
        id="candidate-status"
        value={status}
        disabled={!canManage || pending !== null}
        onChange={(event) => setStatus(event.target.value as CandidateStatus)}
        className="border-border bg-background mt-2 w-full rounded-md border px-3 py-2 text-sm disabled:opacity-60"
      >
        {candidateStatuses.map((item) => (
          <option key={item} value={item}>
            {candidateStatusLabel[item]}
          </option>
        ))}
      </select>

      <label htmlFor="candidate-notes" className="mt-4 block text-sm font-medium">
        Notes
      </label>
      <textarea
        id="candidate-notes"
        value={notes}
        disabled={!canManage || pending !== null}
        onChange={(event) => setNotes(event.target.value)}
        rows={4}
        className="border-border bg-background mt-2 w-full resize-y rounded-md border px-3 py-2 text-sm disabled:opacity-60"
        placeholder="Interview notes, next step, or why this person is on hold."
      />

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={!canManage || pending !== null}
          onClick={() => void run("save")}
          className="bg-foreground text-background inline-flex min-h-9 items-center rounded-md px-3 text-sm font-medium disabled:opacity-60"
        >
          {pending === "save" ? "Saving…" : "Save"}
        </button>
        <button
          type="button"
          disabled={!candidate.resumePath || pending !== null}
          onClick={() => void run("resume")}
          className="border-border inline-flex min-h-9 items-center rounded-md border px-3 text-sm font-medium disabled:opacity-60"
        >
          {pending === "resume" ? "Opening…" : "Open resume"}
        </button>
        {confirmDelete ? (
          <button
            type="button"
            disabled={!canManage || pending !== null}
            onClick={() => void run("delete")}
            className="inline-flex min-h-9 items-center rounded-md bg-red-600 px-3 text-sm font-medium text-white disabled:opacity-60"
          >
            {pending === "delete" ? "Deleting…" : "Confirm delete"}
          </button>
        ) : (
          <button
            type="button"
            disabled={!canManage || pending !== null}
            onClick={() => setConfirmDelete(true)}
            className="text-red-600 inline-flex min-h-9 items-center rounded-md px-3 text-sm font-medium disabled:opacity-60"
          >
            Delete
          </button>
        )}
      </div>

      {candidate.coverLetter ? (
        <section className="mt-5">
          <h3 className="text-sm font-medium">Cover letter</h3>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed whitespace-pre-wrap">
            {candidate.coverLetter}
          </p>
        </section>
      ) : null}
      {candidate.blockchainProject ? (
        <section className="mt-5">
          <h3 className="text-sm font-medium">Blockchain project</h3>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed whitespace-pre-wrap">
            {candidate.blockchainProject}
          </p>
        </section>
      ) : null}

      <CandidateEmail key={candidate.id} id={candidate.id} email={candidate.email} />
    </article>
  );
}

function ChatHistoryDesk() {
  const queryClient = useQueryClient();
  const candidatesQuery = useQuery({
    queryKey: ["admin-candidates"],
    queryFn: () => listCandidates(),
  });
  const historyQuery = useQuery({
    queryKey: ["admin-email-history"],
    queryFn: () => listAllCandidateEmails(),
  });
  const [queryText, setQueryText] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const candidates = candidatesQuery.data?.candidates ?? [];
  const messages = historyQuery.data?.messages ?? [];
  const conversations = useMemo(() => {
    const byId = new Map<
      string,
      {
        id: string;
        name: string;
        email: string;
        role: string | null;
        lastAt: string;
        lastSubject: string;
        preview: string;
        count: number;
        unread: number;
      }
    >();
    for (const candidate of candidates) {
      byId.set(candidate.id, {
        id: candidate.id,
        name: candidate.name,
        email: candidate.email,
        role: candidate.role,
        lastAt: "",
        lastSubject: "",
        preview: "",
        count: 0,
        unread: 0,
      });
    }
    for (const message of messages) {
      const current = byId.get(message.applicationId) ?? {
        id: message.applicationId,
        name: message.candidateName || "Unknown candidate",
        email: message.candidateEmail || "",
        role: message.candidateRole ?? null,
        lastAt: "",
        lastSubject: "",
        preview: "",
        count: 0,
        unread: 0,
      };
      current.count += 1;
      if (message.direction === "inbound" && !message.readAt) current.unread += 1;
      if (!current.lastAt || Date.parse(message.createdAt) >= Date.parse(current.lastAt)) {
        current.lastAt = message.createdAt;
        current.lastSubject = message.subject;
        current.preview = message.body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      }
      byId.set(message.applicationId, current);
    }
    return [...byId.values()]
      .filter((conversation) => conversation.count > 0)
      .filter((conversation) => {
        const haystack = [conversation.name, conversation.email, conversation.role, conversation.lastSubject]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(queryText.trim().toLowerCase());
      })
      .sort((left, right) => Date.parse(right.lastAt) - Date.parse(left.lastAt));
  }, [candidates, messages, queryText]);

  const selected =
    conversations.find((conversation) => conversation.id === selectedId) ?? conversations[0] ?? null;

  return (
    <div className="mt-8">
      {historyQuery.data?.needsMigration ? (
        <section className="border-border bg-card rounded-xl border p-5">
          <h2 className="text-sm font-semibold">Save chat history</h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Run the email SQL once so sent messages stay in Chat history.
          </p>
        </section>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <input
          value={queryText}
          onChange={(event) => setQueryText(event.target.value)}
          placeholder="Search name, email, subject"
          className="border-border bg-background h-10 min-w-56 flex-1 rounded-md border px-3 text-sm outline-none focus-visible:ring-2"
          aria-label="Search chat history"
        />
        <p className="text-muted-foreground text-sm">
          {historyQuery.isLoading ? "Loading…" : `${conversations.length} conversations`}
        </p>
        <button
          type="button"
          onClick={() => {
            void queryClient.invalidateQueries({ queryKey: ["admin-email-history"] });
          }}
          className="border-border inline-flex min-h-10 items-center rounded-md border px-3 text-sm font-medium"
        >
          Refresh
        </button>
      </div>

      {historyQuery.error ? (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {historyQuery.error instanceof Error ? historyQuery.error.message : "Could not load chat history."}
        </p>
      ) : null}

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,34rem)] lg:items-start">
        <ul className="border-border divide-border bg-card divide-y overflow-hidden rounded-xl border lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto">
          {conversations.length === 0 && !historyQuery.isLoading ? (
            <li className="text-muted-foreground px-4 py-10 text-sm">No saved chats yet.</li>
          ) : null}
          {conversations.map((conversation) => (
            <li key={conversation.id}>
              <button
                type="button"
                onClick={() => setSelectedId(conversation.id)}
                className={cn(
                  "hover:bg-secondary/60 flex w-full items-start justify-between gap-3 px-4 py-3 text-left",
                  selected?.id === conversation.id && "bg-secondary",
                )}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{conversation.name}</span>
                  <span className="text-muted-foreground mt-0.5 block truncate text-xs">
                    {conversation.lastSubject || "No subject"} · {formatWhenTime(conversation.lastAt)}
                  </span>
                  <span className="text-muted-foreground mt-1 block truncate text-xs">
                    {conversation.preview || conversation.email}
                  </span>
                </span>
                <span className="text-muted-foreground shrink-0 text-xs">
                  {conversation.unread > 0 ? `${conversation.unread} unread` : `${conversation.count}`}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="order-first lg:sticky lg:top-6 lg:order-none lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
          {selected ? (
            <article className="border-border bg-card rounded-xl border p-5">
              <h2 className="text-lg font-semibold">{selected.name}</h2>
              <p className="text-muted-foreground mt-1 text-sm">
                {selected.role ?? "General application"}
              </p>
              <CandidateEmail key={selected.id} id={selected.id} email={selected.email} />
            </article>
          ) : (
            <div className="border-border text-muted-foreground hidden rounded-xl border border-dashed p-6 text-sm lg:block">
              Saved conversations appear here after you send an email.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CandidateEmail({ id, email }: { id: string; email: string }) {
  const queryClient = useQueryClient();
  const [messages, setMessages] = useState<CandidateEmailMessage[]>([]);
  const [from, setFrom] = useState("Blockvora Recruitment <hello@blockvora.org>");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [needsMigration, setNeedsMigration] = useState(false);
  const [copied, setCopied] = useState(false);
  const sendLock = useRef(false);
  const sendKey = useRef("");
  const sendStore = `blockvora-candidate-email-send:${id}`;

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const result = await listCandidateEmails({ data: { id } });
        if (!active) return;
        setMessages(result.messages);
        setNeedsMigration(result.needsMigration);
        if (result.defaultFrom) {
          setFrom((current) =>
            current === "Blockvora Recruitment <hello@blockvora.org>" ? result.defaultFrom : current,
          );
        }
      } catch {
        if (active) setNotice("Could not load email history.");
      }
    };
    void load();
    const timer = window.setInterval(() => void load(), 15000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [id]);

  const unread = messages.filter((message) => message.direction === "inbound" && !message.readAt).length;

  async function refresh() {
    const history = await listCandidateEmails({ data: { id } });
    setMessages(history.messages);
    setNeedsMigration(history.needsMigration);
    await queryClient.invalidateQueries({ queryKey: ["admin-email-history"] });
  }

  return (
    <section className="border-border mt-5 grid gap-3 rounded-xl border p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">Email conversation</h3>
        <span className="text-muted-foreground text-xs">{unread} unread</span>
      </div>
      <p className="text-muted-foreground break-all text-xs">To: {email}</p>
      {needsMigration ? (
        <div className="border-border bg-background rounded-md border p-3">
          <p className="text-sm">
            Run the email SQL once so this page can save the conversation.
          </p>
          <button
            type="button"
            className="bg-foreground text-background mt-3 inline-flex min-h-9 items-center rounded-md px-3 text-sm font-medium"
            onClick={() => {
              void navigator.clipboard.writeText(emailSetupSql).then(() => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              });
            }}
          >
            {copied ? "Copied" : "Copy email SQL"}
          </button>
        </div>
      ) : null}
      <label className="grid gap-1 text-sm">
        <span className="text-muted-foreground text-xs font-medium">From</span>
        <input
          aria-label="From email"
          placeholder="Blockvora Recruitment <hello@blockvora.org>"
          maxLength={200}
          value={from}
          onChange={(event) => {
            sendKey.current = "";
            sessionStorage.removeItem(sendStore);
            setFrom(event.target.value);
          }}
          className="border-border bg-background w-full rounded-md border p-2 text-sm"
        />
      </label>
      <div className="max-h-80 space-y-3 overflow-y-auto overscroll-contain" aria-live="polite">
        {messages.length === 0 ? (
          <p className="text-muted-foreground text-sm">No messages yet.</p>
        ) : null}
        {messages.map((message) => (
          <article
            key={message.id}
            className={cn(
              "rounded-lg p-3 text-sm",
              message.direction === "outbound" ? "bg-secondary ml-5" : "bg-secondary/60 mr-5",
            )}
          >
            <p className="text-muted-foreground text-xs">
              {message.direction === "outbound" ? "Recruiter" : "Candidate"} ·{" "}
              {formatWhenTime(message.createdAt)}
            </p>
            <p className="font-medium break-words">{message.subject}</p>
            {looksLikeHtml(message.body) ? (
              <div
                className="mt-1 max-w-none break-words text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sanitizeEmailHtml(message.body) }}
              />
            ) : (
              <p className="whitespace-pre-wrap break-words">{message.body}</p>
            )}
            {message.direction === "inbound" ? (
              <button
                type="button"
                className="mt-2 text-xs underline-offset-4 hover:underline"
                onClick={() => {
                  sendKey.current = "";
                  sessionStorage.removeItem(sendStore);
                  setSubject(
                    /^re:/i.test(message.subject) ? message.subject : `Re: ${message.subject}`,
                  );
                }}
              >
                Reply
              </button>
            ) : null}
          </article>
        ))}
      </div>
      {unread > 0 ? (
        <button
          type="button"
          className="text-left text-xs underline-offset-4 hover:underline"
          onClick={() => {
            void markCandidateEmailsRead({ data: { id } })
              .then(() =>
                setMessages((current) =>
                  current.map((message) =>
                    message.direction === "inbound"
                      ? { ...message, readAt: new Date().toISOString() }
                      : message,
                  ),
                ),
              )
              .catch(() => setNotice("Could not mark read."));
          }}
        >
          Mark replies as read
        </button>
      ) : null}
      <input
        aria-label="Email subject"
        placeholder="Subject"
        maxLength={200}
        value={subject}
        onChange={(event) => {
          sendKey.current = "";
          sessionStorage.removeItem(sendStore);
          setSubject(event.target.value);
        }}
        className="border-border bg-background w-full rounded-md border p-2 text-sm"
      />
      <textarea
        aria-label="Email HTML message"
        placeholder="Paste or write HTML..."
        rows={8}
        maxLength={30000}
        value={body}
        onChange={(event) => {
          sendKey.current = "";
          sessionStorage.removeItem(sendStore);
          setBody(event.target.value);
        }}
        className="border-border bg-background w-full rounded-md border p-2 font-mono text-sm"
      />
      {body.trim() ? (
        <div className="border-border bg-background rounded-md border p-3 text-sm">
          <p className="text-muted-foreground mb-2 text-xs font-medium tracking-wide uppercase">
            HTML preview
          </p>
          <div
            className="break-words"
            dangerouslySetInnerHTML={{ __html: wrapEmailHtml(toEmailHtml(body), "/logo.png") }}
          />
        </div>
      ) : null}
      <button
        type="button"
        disabled={busy || !from.trim() || !subject.trim() || !body.trim()}
        className="bg-foreground text-background inline-flex min-h-9 w-fit items-center rounded-md px-3 text-sm font-medium disabled:opacity-50"
        onClick={() => {
          if (sendLock.current) return;
          sendLock.current = true;
          if (!sendKey.current) {
            try {
              const saved = JSON.parse(sessionStorage.getItem(sendStore) || "") as {
                key?: string;
                from?: string;
                subject?: string;
                body?: string;
              };
              if (
                saved.key &&
                saved.from === from &&
                saved.subject === subject &&
                saved.body === body
              ) {
                sendKey.current = saved.key;
              }
            } catch {
              sendKey.current = "";
            }
          }
          if (!sendKey.current) sendKey.current = crypto.randomUUID();
          sessionStorage.setItem(
            sendStore,
            JSON.stringify({ key: sendKey.current, from, subject, body }),
          );
          void (async () => {
            setBusy(true);
            setNotice("");
            try {
              const result = await sendCandidateEmail({
                data: { id, from, subject, body, idempotencyKey: sendKey.current },
              });
              sendKey.current = "";
              sessionStorage.removeItem(sendStore);
              setBody("");
              if (result.storedLocally) {
                setNotice("Saved to chat history locally. Set RESEND_API_KEY to send.");
              } else if (result.historySaved) {
                setNotice("Sent and saved to chat history.");
              } else {
                setNotice("Email sent. Do not send again. Chat history could not be saved.");
              }
              try {
                await refresh();
              } catch {
                // The email already left. A history reload failure must not look like a failed send.
              }
            } catch (cause) {
              setNotice(
                cause instanceof Error
                  ? cause.message
                  : "Request failed. Retry once. A second copy will not be sent.",
              );
            } finally {
              sendLock.current = false;
              setBusy(false);
            }
          })();
        }}
      >
        {busy ? "Sending..." : "Send email"}
      </button>
      {notice ? (
        <p role="status" className="text-xs break-words">
          {notice}
        </p>
      ) : null}
    </section>
  );
}

function Row({ label, value, href }: { label: string; value: string | null; href?: string | null }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="truncate">
        {value && href ? (
          <a href={href} className="underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
            {value}
          </a>
        ) : (
          (value ?? "—")
        )}
      </dd>
    </div>
  );
}

function StatusBadge({ status }: { status: CandidateStatus }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 rounded-full px-2 py-0.5 text-[0.7rem] font-medium",
        status === "new" && "bg-zinc-100 text-zinc-700",
        status === "reviewing" && "bg-blue-50 text-blue-700",
        status === "interview" && "bg-violet-50 text-violet-700",
        status === "offer" && "bg-amber-50 text-amber-800",
        status === "hired" && "bg-emerald-50 text-emerald-700",
        status === "rejected" && "bg-red-50 text-red-700",
      )}
    >
      {candidateStatusLabel[status]}
    </span>
  );
}

function walletLabel(installed: boolean | null) {
  if (installed === true) return "Installed";
  if (installed === false) return "Not installed";
  return "";
}

function candidateOsLabel(value: string | null) {
  const os = value?.trim();
  return os ? os : "Unknown";
}

function compareCandidates(
  left: Candidate,
  right: Candidate,
  sortBy: "newest" | "oldest" | "os-asc" | "os-desc",
) {
  if (sortBy === "oldest") {
    return Date.parse(left.createdAt) - Date.parse(right.createdAt);
  }
  if (sortBy === "os-asc" || sortBy === "os-desc") {
    const osOrder = candidateOsLabel(left.applicantOs).localeCompare(candidateOsLabel(right.applicantOs));
    if (osOrder !== 0) return sortBy === "os-asc" ? osOrder : -osOrder;
  }
  return Date.parse(right.createdAt) - Date.parse(left.createdAt);
}

function formatWhen(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value || "—";
  return format(date, "MMM d, yyyy");
}

function formatWhenTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value || "—";
  return format(date, "MMM d, yyyy HH:mm");
}
