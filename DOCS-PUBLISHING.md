# Publishing documents

1. Review and export document PDFs. Never copy internal PRDs, security details, NDAs or financial models into public/.
2. Save document PDFs under private/docs/. Do not place them in public/docs/.
3. The public /docs pages are hidden. The Luxvora whitepaper is emailed as a 15-minute private link after a request. One separate private forever link also exists.
4. Run npm ci, npm run dev and confirm /docs returns not found and public PDF URLs are unavailable. Run npm run build before deploying.

This is a source-controlled publishing workflow, not an admin upload interface.
