import { useMemo, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Download, FileText, Search } from "lucide-react";
import {
  documentCategoryLabels,
  documentFilters,
  publishedDocuments,
  type DocumentFilterId,
} from "@/config/documents";
import { cn } from "@/lib/utils";

const library = publishedDocuments();

function fileName(file: string) {
  const name = file.split("/").pop();
  return name && name.length > 0 ? name : "document.pdf";
}

export function DocumentLibrary() {
  const [filter, setFilter] = useState<DocumentFilterId>("all");
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return library.filter((document) => {
      if (filter !== "all" && document.category !== filter) return false;
      if (!needle) return true;
      const category = documentCategoryLabels[document.category];
      return `${document.title} ${document.description} ${category} ${document.version}`
        .toLowerCase()
        .includes(needle);
    });
  }, [filter, query]);

  function onCategoryKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextKey = event.key === "ArrowDown" || event.key === "ArrowRight";
    const prevKey = event.key === "ArrowUp" || event.key === "ArrowLeft";
    if (!nextKey && !prevKey) return;
    event.preventDefault();
    const next = prevKey
      ? (index - 1 + documentFilters.length) % documentFilters.length
      : (index + 1) % documentFilters.length;
    const nextFilter = documentFilters[next];
    if (!nextFilter) return;
    setFilter(nextFilter.id);
    const button =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[next];
    button?.focus();
  }

  const countLabel = results.length === 1 ? "1 document" : `${results.length} documents`;

  return (
    <div className="grid gap-8 md:grid-cols-[220px_1fr]">
      <nav aria-label="Document categories">
        <h2 className="mb-4 text-xs font-semibold tracking-widest text-zinc-500 uppercase">
          Categories
        </h2>
        <div
          role="radiogroup"
          aria-label="Filter documents by category"
          className="flex flex-wrap gap-2 md:flex-col"
        >
          {documentFilters.map((category, index) => {
            const selected = filter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setFilter(category.id)}
                onKeyDown={(event) => onCategoryKeyDown(event, index)}
                className={cn(
                  "rounded-md px-4 py-2 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
                  selected
                    ? "bg-zinc-950 text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200",
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </nav>

      <section aria-label="Document library">
        <label htmlFor="docs-search" className="sr-only">
          Search documents
        </label>
        <div className="flex items-center gap-3 rounded-lg border border-zinc-300 px-4 focus-within:ring-2 focus-within:ring-blue-600">
          <Search className="size-5 shrink-0 text-zinc-500" aria-hidden="true" />
          <input
            id="docs-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search documents"
            type="search"
            className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
          />
        </div>

        <p aria-live="polite" className="my-5 text-sm text-zinc-500">
          {countLabel}
        </p>

        {results.length === 0 ? (
          <p className="rounded-lg border border-zinc-200 p-6 text-sm text-zinc-600">
            No documents match {query.trim() ? `“${query.trim()}”` : "this category"}. Try another
            search or category.
          </p>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {results.map((document) => {
              const category = documentCategoryLabels[document.category];
              return (
                <article
                  key={document.id}
                  className="flex flex-col rounded-xl border border-zinc-200 p-6"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="size-7 text-blue-700" aria-hidden="true" />
                    <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-semibold tracking-wide text-zinc-700">
                      PDF
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-medium text-zinc-500">
                    {category} · Version {document.version}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">{document.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                    {document.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link
                      to="/docs/$id"
                      params={{ id: document.id }}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      Read PDF
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={document.file}
                      download={fileName(document.file)}
                      className="inline-flex items-center gap-1 rounded-sm text-sm font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Download className="size-4" aria-hidden="true" />
                      Download PDF
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
