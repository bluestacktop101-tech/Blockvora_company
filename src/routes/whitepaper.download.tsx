import { createFileRoute } from "@tanstack/react-router";
import { readWhitepaperAccess } from "@/lib/whitepaper";
import { readWhitepaperPdf, whitepaperEditionForRequest } from "@/lib/whitepaper-file";

function htmlPage(title: string, body: string, status: number) {
  return new Response(
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <title>${title}</title>
  </head>
  <body style="font-family: Georgia, serif; max-width: 40rem; margin: 4rem auto; padding: 0 1.25rem; color: #18181b;">
    <h1>${title}</h1>
    <p>${body}</p>
    <p><a href="/whitepaper">Request the whitepaper</a></p>
  </body>
</html>`,
    {
      status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    },
  );
}

export const Route = createFileRoute("/whitepaper/download")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const token = new URL(request.url).searchParams.get("token") ?? "";
        const access = readWhitepaperAccess(token);
        if (!access.ok && access.reason === "expired") {
          return htmlPage(
            "This whitepaper link has expired",
            "Emailed whitepaper links are available for 15 minutes. Request the whitepaper again to receive a new link.",
            410,
          );
        }
        if (!access.ok) {
          return htmlPage(
            "This whitepaper link is not valid",
            "Request the whitepaper with the form to receive a 15-minute download link.",
            403,
          );
        }

        const edition = whitepaperEditionForRequest(request);
        if (!edition) {
          return htmlPage(
            "The whitepaper is not available on this device",
            "Request the whitepaper from a computer to download it.",
            403,
          );
        }

        try {
          const pdf = await readWhitepaperPdf(edition);
          return new Response(pdf.bytes, {
            status: 200,
            headers: {
              "content-type": "application/pdf",
              "content-disposition": `attachment; filename="${pdf.filename}"`,
              "cache-control": "no-store",
              "x-robots-tag": "noindex, nofollow",
            },
          });
        } catch {
          return htmlPage(
            "The whitepaper is unavailable",
            "Please subscribe again in a few minutes, or email hello@blockvora.org.",
            503,
          );
        }
      },
    },
  },
});
