# Publishing documents

1. Review and export the public edition to PDF. Never copy internal PRDs, security details, NDAs or financial models into public/.
2. Save the PDF under public/docs/, for example luxvora-whitepaper-v1.0.pdf.
3. In src/config/documents.ts add `file: "/docs/luxvora-whitepaper-v1.0.pdf"` to the whitepaper entry. Update the version when needed.
4. Run npm ci, npm run dev and test /docs, search, filters, PDF viewing and download. Run npm run build before deploying.

All entries start unpublished; no PDF files are automatically released. The public directory is accessible without authentication. Removing a catalog entry does not remove its file; remove the file and redeploy to withdraw it. This is a source-controlled publishing workflow, not an admin upload interface.
