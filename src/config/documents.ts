export type DocumentCategory = "Corporate" | "Product" | "Protocol" | "Developers";

export type PublicDocument = {
  id: string;
  title: string;
  category: DocumentCategory;
  description: string;
  version: string;
  file?: string;
};

/** Display labels. Protocol documents are grouped as Protocol & Economics. */
export const documentCategoryLabels: Record<DocumentCategory, string> = {
  Corporate: "Corporate",
  Product: "Product",
  Protocol: "Protocol & Economics",
  Developers: "Developers",
};

export const documentFilters = [
  { id: "all", label: "All Documents" },
  { id: "Corporate", label: documentCategoryLabels.Corporate },
  { id: "Product", label: documentCategoryLabels.Product },
  { id: "Protocol", label: documentCategoryLabels.Protocol },
  { id: "Developers", label: documentCategoryLabels.Developers },
] as const;

export type DocumentFilterId = (typeof documentFilters)[number]["id"];

export const documents: PublicDocument[] = [
  {
    id: "blockvora-company-profile",
    title: "Blockvora Company Profile",
    category: "Corporate",
    description: "Accessible. Transparent. Connected.",
    version: "1.0",
    file: "/docs/blockvora-company-profile-v1.0.pdf",
  },
  {
    id: "luxvora-whitepaper",
    title: "Luxvora Whitepaper",
    category: "Product",
    description: "Own the Extraordinary. | Public edition",
    version: "1.0",
    file: "/docs/luxvora-whitepaper-v1.0.pdf",
  },
  {
    id: "luxvora-litepaper",
    title: "Luxvora Litepaper",
    category: "Product",
    description: "A concise introduction to the Luxvora ecosystem.",
    version: "1.0",
    file: "/docs/luxvora-litepaper-v1.0.pdf",
  },
  {
    id: "luxvora-roadmap",
    title: "Luxvora Product Roadmap",
    category: "Product",
    description: "Milestone-based development plan.",
    version: "1.0",
    file: "/docs/luxvora-roadmap-v1.0.pdf",
  },
  {
    id: "luxvora-tokenomics",
    title: "LUXV Tokenomics",
    category: "Protocol",
    description: "Public edition | Supply, allocation and planned utility.",
    version: "1.0",
    file: "/docs/luxvora-tokenomics-v1.0.pdf",
  },
  {
    id: "luxvora-protocol-overview",
    title: "Luxvora Protocol Overview",
    category: "Protocol",
    description: "Public description of protocol modules and transaction integrity.",
    version: "1.0",
    file: "/docs/luxvora-protocol-overview-v1.0.pdf",
  },
  {
    id: "luxvora-technical-overview",
    title: "Luxvora Technical Architecture Overview",
    category: "Developers",
    description: "Public engineering architecture and system boundaries.",
    version: "1.0",
    file: "/docs/luxvora-technical-overview-v1.0.pdf",
  },
  {
    id: "luxvora-technical-project-brief",
    title: "Luxvora Technical Project Brief",
    category: "Developers",
    description: "Candidate-facing engineering scope and development priorities.",
    version: "1.0",
    file: "/docs/luxvora-technical-project-brief-v1.0.pdf",
  },
];

export function publishedDocuments() {
  return documents.filter((document): document is PublicDocument & { file: string } =>
    Boolean(document.file),
  );
}
