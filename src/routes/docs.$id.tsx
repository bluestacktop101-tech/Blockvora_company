import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";
import { documents, documentCategoryLabels } from "@/config/documents";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/docs/$id")({
  loader: ({ params }) => {
    const document = documents.find((item) => item.id === params.id && item.file);
    if (!document?.file) throw notFound();
    return document;
  },
  head: ({ loaderData }) => {
    if (!loaderData?.file) return {};
    const head = pageHead({
      title: loaderData.title,
      description: loaderData.description,
      path: `/docs/${loaderData.id}`,
    });
    return {
      ...head,
      links: [
        ...(head.links ?? []),
        { rel: "icon", href: "/logo.png", type: "image/png" },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "apple-touch-icon", href: "/logo.png" },
      ],
    };
  },
  component: DocumentReader,
});

function fileName(file: string) {
  const name = file.split("/").pop();
  return name && name.length > 0 ? name : "document.pdf";
}

function DocumentReader() {
  const document = Route.useLoaderData();
  if (!document.file) return null;

  return (
    <div className="bg-white text-zinc-950">
      <div className="border-b border-zinc-200">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <img src="/logo.png" alt="" className="size-8 shrink-0 rounded-md" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-500">
                {documentCategoryLabels[document.category]} · Version {document.version}
              </p>
              <h1 className="truncate text-sm font-semibold sm:text-base">{document.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/docs"
              className="inline-flex items-center gap-1 text-sm font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All documents
            </Link>
            <a
              href={document.file}
              download={fileName(document.file)}
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Download className="size-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      </div>
      <iframe
        title={document.title}
        src={document.file}
        className="h-[calc(100vh-8.5rem)] w-full bg-zinc-100"
      />
    </div>
  );
}
