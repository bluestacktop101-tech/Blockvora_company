import type { BlogPost } from "./types";

const luxvoraReading = [
  { label: "Luxvora", to: "/luxvora" },
  { label: "Documentation Center", to: "/docs" },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "building-luxvora-product-roadmap",
    title: "Building Luxvora: From Real Estate to a Multi-Asset Ecosystem",
    excerpt:
      "Discover Luxvora’s phased roadmap, from Swiss real estate fractionalization to multi-asset infrastructure and future RWA-backed lending.",
    category: "Product Development",
    date: "2026-11-10",
    image: {
      src: "/blog/luxvora-roadmap.jpg",
      alt: "A mechanical watch, a gold ring, and a model of a modern building",
    },
    readTime: "2 min",
    author: "Blockvora Engineering",
    authorRole: "Engineering",
    relatedPosts: [
      "introducing-luxvora-real-world-asset-ownership",
      "beyond-tokenization-rwa-infrastructure",
    ],
    links: luxvoraReading,
    sections: [
      {
        heading: "Phase One: Protocol Foundation",
        body: "The development of Luxvora follows a phased approach that prioritizes reliable ownership infrastructure before introducing more complex financial capabilities. Rather than attempting to support every asset category from the beginning, Blockvora is concentrating on establishing a reusable protocol foundation.",
        paragraphs: [
          "The initial development phase focuses on asset registration, ownership infrastructure, participant eligibility, transaction processing and financial reconciliation. These components establish the technical foundation required for subsequent product development.",
        ],
      },
      {
        heading: "Phase Two: Real Estate MVP",
        body: "Swiss mixed-use real estate is the initial asset category. The MVP is intended to demonstrate the complete primary ownership workflow, including asset registration, participant onboarding, fractional ownership administration and stablecoin settlement. The objective is to establish a reliable connection between digital transactions and applicable legal ownership processes.",
      },
      {
        heading: "Phase Three: Marketplace and Distribution",
        body: "Subsequent development will introduce controlled secondary transactions, portfolio administration and eligible asset income distributions. These capabilities require additional transaction coordination, ownership verification and financial accounting mechanisms.",
      },
      {
        heading: "Phase Four: LUXV Ecosystem",
        body: "The planned LUXV ecosystem introduces protocol utility, governance participation, staking and incentive mechanisms. Token functionality will be developed alongside the operational requirements of the underlying protocol.",
      },
      {
        heading: "Phase Five: Multi-Asset Expansion",
        body: "Luxury watches and fine jewelry represent the next planned asset categories. These markets introduce different requirements for authentication, provenance, physical custody, insurance and valuation. Luxvora’s modular architecture is intended to accommodate these requirements through asset-specific policies.",
      },
      {
        heading: "Phase Six: Cross-Chain Infrastructure",
        body: "Expanded Ethereum and Arbitrum interoperability will support the broader development of the Luxvora ecosystem. Cross-chain functionality must maintain consistent supply accounting and enforce appropriate security boundaries.",
      },
      {
        heading: "Phase Seven: Asset-Backed Lending",
        body: "The longer-term roadmap includes infrastructure for using eligible real-world asset interests as collateral. This introduces additional requirements around collateral valuation, enforceable security interests, risk management and loan administration.",
      },
      {
        heading: "Building the Engineering Team",
        body: "Delivering this roadmap requires expertise across smart contract development, distributed systems, backend engineering, frontend applications, infrastructure and security. Blockvora’s engineering direction emphasizes production-oriented development, maintainable architecture and responsible implementation of blockchain technology.",
        links: [
          { label: "Luxvora Product Roadmap", to: "/docs/luxvora-roadmap" },
          { label: "Technical Project Brief", to: "/docs/luxvora-technical-project-brief" },
        ],
      },
    ],
  },
  {
    slug: "understanding-luxv-tokenomics-and-utility",
    title: "Understanding LUXV: Utility, Governance and Protocol Economics",
    excerpt:
      "Understand LUXV’s fixed supply, allocation, planned utility, governance and relationship to real-world asset ownership.",
    category: "Tokenomics",
    date: "2026-10-10",
    image: {
      src: "/blog/luxv-tokenomics.jpg",
      alt: "Stacked brushed-metal rings on pale stone",
    },
    readTime: "2 min",
    author: "Blockvora Research",
    authorRole: "Research",
    relatedPosts: [
      "introducing-luxvora-real-world-asset-ownership",
      "beyond-tokenization-rwa-infrastructure",
    ],
    links: luxvoraReading,
    sections: [
      {
        heading: "A Defined Supply Model",
        body: "A sustainable blockchain ecosystem requires a clear relationship between its economic mechanisms and the services provided by its underlying infrastructure. LUXV is the proposed native utility and governance token of Luxvora Protocol. Its design separates protocol-level participation from ownership interests in individual real-world assets.",
        paragraphs: ["LUXV has a planned fixed maximum supply of 1,000,000,000 tokens."],
        table: {
          caption: "Planned LUXV allocation",
          headers: ["Allocation", "Percentage", "LUXV"],
          align: ["left", "right", "right"],
          rows: [
            ["Ecosystem incentives", "30%", "300,000,000"],
            ["Treasury and development", "25%", "250,000,000"],
            ["Team and advisers", "20%", "200,000,000"],
            ["Strategic investors", "15%", "150,000,000"],
            ["Liquidity and launch", "10%", "100,000,000"],
          ],
        },
        after: [
          "Structured vesting and phased distribution are intended to support long-term ecosystem development and manage token release pressure.",
        ],
      },
      {
        heading: "Protocol Utility",
        body: "The planned utility model includes protocol fee mechanisms, eligible fee discounts, ecosystem incentives, staking and governance participation. These capabilities will be introduced according to the protocol’s development progress and applicable requirements.",
        paragraphs: [
          "Primary asset purchases are designed around stablecoin settlement rather than requiring participants to acquire LUXV.",
        ],
      },
      {
        heading: "Separating Protocol Tokens from Asset Ownership",
        body: "LUXV is not intended to represent ownership of a specific property, watch or other physical asset. Individual asset ownership interests are administered separately through the relevant asset-specific ownership infrastructure.",
        paragraphs: [
          "Holding LUXV does not automatically confer rights to rental income, company equity or physical asset ownership.",
        ],
      },
      {
        heading: "Sustainable Incentives",
        body: "Token incentives must be evaluated against available funding, ecosystem participation and actual protocol activity. Luxvora’s proposed economic framework emphasizes defined reward budgets and transparent distribution mechanisms rather than guaranteed staking returns.",
        paragraphs: [
          "Governance participation is intended to support eligible protocol-level decisions within established operational and legal boundaries.",
        ],
      },
      {
        heading: "Long-Term Economic Development",
        body: "The economic design of LUXV will evolve alongside the development of Luxvora’s infrastructure. The objective is to establish a token model that supports practical protocol functionality rather than relying exclusively on speculative demand.",
        links: [{ label: "Luxvora Tokenomics Paper", to: "/docs/luxvora-tokenomics" }],
      },
    ],
  },
  {
    slug: "inside-luxvora-protocol-architecture",
    title: "Inside Luxvora Protocol: A Modular Architecture for Digital Ownership",
    excerpt:
      "Explore Luxvora Protocol’s modular architecture, including asset registration, tokenization, compliance and settlement.",
    category: "Engineering",
    date: "2026-09-10",
    image: {
      src: "/blog/protocol-architecture.jpg",
      alt: "A modular structure of pale metal frames and frosted glass",
    },
    readTime: "2 min",
    author: "Blockvora Engineering",
    authorRole: "Engineering",
    relatedPosts: [
      "introducing-luxvora-real-world-asset-ownership",
      "beyond-tokenization-rwa-infrastructure",
    ],
    links: luxvoraReading,
    sections: [
      {
        heading: "Asset Registry",
        body: "Developing infrastructure for real-world assets requires more than deploying smart contracts and connecting a marketplace interface. The system must coordinate ownership records, financial transactions, compliance requirements and external asset administration while maintaining consistency across multiple components. Luxvora Protocol is being developed as a modular architecture to address these requirements.",
        paragraphs: [
          "The Asset Registry establishes a consistent digital identity for each supported asset. It connects asset metadata, ownership documentation, valuation records and lifecycle status within the protocol’s registration framework. Asset-specific policies determine how different categories of physical assets are administered.",
        ],
      },
      {
        heading: "Tokenization and Ownership",
        body: "The Tokenization Engine manages the digital representation of eligible ownership interests. The Ownership Registry coordinates ownership records and authorized changes, connecting blockchain-based representations with applicable legal and administrative processes.",
        paragraphs: [
          "These components are designed to prevent digital ownership records from becoming disconnected from the underlying asset.",
        ],
      },
      {
        heading: "Compliance and Settlement",
        body: "The Compliance Engine evaluates applicable participant and transaction requirements. The Settlement Protocol coordinates payment processing, ownership transitions and financial reconciliation. USDC and USDT are the planned settlement assets.",
      },
      {
        heading: "Distribution and Exchange",
        body: "The Distribution Engine is designed to administer eligible asset-generated proceeds according to recorded ownership interests. The Exchange Protocol will support controlled secondary transactions, incorporating applicable eligibility requirements and asset-specific transfer conditions.",
      },
      {
        heading: "Ethereum and Arbitrum",
        body: "Ethereum provides the proposed foundation for canonical protocol assets, while Arbitrum offers an environment for potentially more cost-efficient transactions. Cross-chain functionality will require explicit supply accounting, transaction verification and security controls.",
      },
      {
        heading: "Engineering for Reliability",
        body: "The development of Luxvora prioritizes consistent ownership and financial records, explicit authorization boundaries, auditable transaction processing, separation of protocol responsibilities, controlled system upgrades and security throughout the asset lifecycle.",
        paragraphs: [
          "The marketplace is an application built on top of this infrastructure, rather than the infrastructure itself. This separation allows Blockvora to develop Luxvora as an extensible protocol capable of supporting multiple applications and asset categories over time.",
        ],
      },
    ],
  },
  {
    slug: "swiss-real-estate-luxvora-fractional-ownership",
    title: "Why Swiss Real Estate Is the Starting Point for Luxvora",
    excerpt:
      "Learn why Swiss mixed-use real estate is the initial focus of Luxvora’s fractional ownership infrastructure.",
    category: "Real Estate",
    date: "2026-08-10",
    image: {
      src: "/blog/swiss-real-estate.jpg",
      alt: "A modern brick and glass mixed-use building",
    },
    readTime: "2 min",
    author: "Blockvora Research",
    authorRole: "Research",
    relatedPosts: [
      "introducing-luxvora-real-world-asset-ownership",
      "beyond-tokenization-rwa-infrastructure",
    ],
    links: luxvoraReading,
    sections: [
      {
        heading: "Addressing Traditional Ownership Barriers",
        body: "Real estate is a natural starting point for exploring the practical application of blockchain-based ownership infrastructure. Property combines tangible economic value, established ownership frameworks and ongoing administrative requirements. Luxvora’s initial product development focuses on Swiss mixed-use real estate.",
        paragraphs: [
          "Direct property acquisition typically requires substantial capital, legal coordination and ongoing management. Fractional ownership introduces an alternative approach by dividing eligible ownership interests into smaller portions.",
          "Luxvora aims to support this process through digital infrastructure that connects participant records, ownership documentation and transaction settlement.",
        ],
      },
      {
        heading: "A Practical Fractional Ownership Example",
        body: "Consider a hypothetical property valued at USD 100,000, represented by 1,000 equal economic units. Each unit would correspond to USD 100 of the initial asset valuation. A participant acquiring ten units would hold an economic interest equivalent to one percent, subject to the applicable legal structure and ownership arrangements.",
        paragraphs: [
          "This example illustrates how fractionalization can reduce the initial capital required to participate in an asset. It does not represent an available investment or guarantee future returns.",
        ],
      },
      {
        heading: "Ownership and Legal Recognition",
        body: "Swiss real estate operates within an established legal framework. Blockchain transactions alone do not replace legally required property transfer procedures or land registry records.",
        paragraphs: [
          "Luxvora’s development approach recognizes the importance of coordinating digital ownership records with legally recognized ownership interests. Participant eligibility, property acquisition restrictions and transaction requirements must be addressed for each asset.",
        ],
      },
      {
        heading: "Income and Ownership Administration",
        body: "For income-producing properties, Luxvora’s planned infrastructure includes mechanisms for recording eligible rental income, operating expenses and distributable proceeds.",
        paragraphs: [
          "Quarterly distributions are part of the proposed product model, subject to actual asset performance, expenses and applicable obligations. Property appreciation remains separate from distributed income and cannot be guaranteed.",
        ],
      },
      {
        heading: "Establishing the Foundation",
        body: "Starting with real estate allows Blockvora to concentrate on ownership administration, settlement, compliance and financial reconciliation. The resulting infrastructure is intended to provide a foundation for expansion into additional physical asset markets.",
      },
    ],
  },
  {
    slug: "beyond-tokenization-rwa-infrastructure",
    title: "Beyond Tokenization: Building the Infrastructure for Real-World Assets",
    excerpt:
      "Explore the infrastructure behind real-world asset tokenization, including legal ownership, compliance, custody and asset lifecycle management.",
    category: "Blockchain & RWA",
    date: "2026-07-10",
    image: {
      src: "/blog/beyond-tokenization.jpg",
      alt: "Interconnected glass cubes in a bright gallery",
    },
    readTime: "2 min",
    author: "Blockvora Research",
    authorRole: "Research",
    relatedPosts: [
      "introducing-luxvora-real-world-asset-ownership",
      "swiss-real-estate-luxvora-fractional-ownership",
    ],
    links: luxvoraReading,
    sections: [
      {
        heading: "Connecting Physical and Digital Ownership",
        body: "Real-world asset tokenization is often described as the process of representing physical or financial assets on a blockchain. While this definition is technically correct, it overlooks the operational infrastructure necessary to make tokenized ownership meaningful.",
        paragraphs: [
          "A token alone does not establish legal ownership, verify an asset’s condition or guarantee that an underlying asset can be transferred. These challenges are central to the development of Luxvora Protocol.",
          "Physical assets exist within established legal and commercial systems. Property ownership is recorded through recognized legal mechanisms, while luxury goods require authentication, provenance documentation and appropriate custody arrangements.",
          "Blockchain infrastructure must accommodate these systems rather than assume it can replace them. Luxvora is being designed to connect asset records, ownership interests and transaction histories through a coordinated digital infrastructure.",
        ],
      },
      {
        heading: "The Asset Lifecycle",
        body: "A comprehensive RWA platform must support asset sourcing and documentation, ownership and authenticity verification, valuation and eligibility assessment, fractionalization and issuance, ownership administration, income distribution where applicable, secondary transfers and eventual asset disposal.",
        paragraphs: [
          "Each stage introduces different technical, operational and legal requirements.",
        ],
      },
      {
        heading: "Why Compliance Belongs in the Protocol",
        body: "Compliance cannot be treated exclusively as a frontend feature. Eligibility requirements and transfer restrictions must remain enforceable throughout the transaction lifecycle.",
        paragraphs: [
          "Luxvora’s proposed architecture incorporates compliance controls into its ownership and settlement processes, enabling asset-specific requirements to be applied consistently.",
        ],
      },
      {
        heading: "Building for Multiple Asset Classes",
        body: "Real estate, watches and jewelry have fundamentally different ownership and custody requirements. Rather than forcing every asset into an identical structure, Luxvora is designed around configurable asset policies supported by common registration, ownership and settlement infrastructure.",
      },
      {
        heading: "From Digital Representation to Practical Infrastructure",
        body: "The long-term value of RWA technology will depend on its ability to support reliable ownership administration, transparent transactions and effective coordination between physical and digital systems. At Blockvora, this is the engineering challenge we are addressing through Luxvora.",
      },
    ],
  },
  {
    slug: "introducing-luxvora-real-world-asset-ownership",
    title: "Introducing Luxvora: A New Approach to Real-World Asset Ownership",
    excerpt:
      "Discover Luxvora, Blockvora’s proprietary real-world asset protocol designed for fractional ownership, digital settlement and high-value physical assets.",
    category: "Product Announcement",
    date: "2026-06-10",
    image: {
      src: "/blog/introducing-luxvora.jpg",
      alt: "A contemporary stone and glass mixed-use building",
    },
    readTime: "2 min",
    author: "Blockvora",
    authorRole: "Product",
    relatedPosts: [
      "beyond-tokenization-rwa-infrastructure",
      "swiss-real-estate-luxvora-fractional-ownership",
    ],
    links: luxvoraReading,
    sections: [
      {
        heading: "Own the Extraordinary",
        body: "Ownership of high-value assets has traditionally been constrained by capital requirements, fragmented markets and complex administrative processes. Blockchain technology offers an opportunity to reconsider how these assets are accessed, managed and transferred.",
        paragraphs: [
          "At Blockvora, we are developing Luxvora, a proprietary real-world asset protocol designed to connect physical assets with digital ownership infrastructure.",
          "Luxvora begins with a straightforward objective: make participation in high-value asset markets more accessible without compromising the integrity of underlying ownership.",
          "Our initial focus is Swiss mixed-use real estate, with planned expansion into luxury watches, fine jewelry and other high-value physical assets. Through fractionalization, eligible participants could acquire smaller ownership interests rather than purchasing an entire asset.",
        ],
      },
      {
        heading: "Infrastructure Beyond Tokenization",
        body: "Creating a digital token is only one part of the ownership process. A reliable real-world asset platform must also address legal ownership, asset verification, custody, settlement, compliance and ongoing administration.",
        paragraphs: [
          "Luxvora is being designed around these requirements through a modular protocol architecture that connects on-chain transactions with off-chain asset management.",
        ],
      },
      {
        heading: "Building the Luxvora Ecosystem",
        body: "The planned ecosystem brings together asset registration and verification, fractional ownership infrastructure, digital marketplace functionality, stablecoin settlement, asset income distribution, controlled secondary trading and future asset-backed lending.",
        paragraphs: [
          "Ethereum and Arbitrum form the foundation of the proposed blockchain infrastructure, with USDC and USDT supporting settlement.",
        ],
      },
      {
        heading: "Looking Forward",
        body: "Luxvora represents Blockvora’s long-term commitment to building practical blockchain infrastructure for real-world markets. Our focus is not simply to digitize assets, but to develop the systems required to manage digital ownership responsibly throughout an asset’s lifecycle.",
        paragraphs: ["Luxvora — Own the Extraordinary."],
        links: [{ label: "Documentation Center", to: "/docs" }],
      },
    ],
  },
  {
    slug: "production-rag-for-regulated-data",
    title: "Production RAG for Regulated Data",
    excerpt:
      "How to design retrieval systems that respect ACLs, cite sources and survive security review.",
    category: "AI Engineering",
    date: "2026-05-12",
    readTime: "8 min",
    author: "Maya Chen",
    authorRole: "Principal AI Engineer",
    relatedPosts: [
      "agent-guardrails-that-operators-trust",
      "clinical-ai-needs-workflow-not-just-models",
    ],
    sections: [
      {
        heading: "Start from access control, not embeddings",
        body: "Most RAG failures in enterprises are permission failures. If your index flattens documents without propagating ACLs, you will eventually answer a question with a document the user should never see. Design retrieval as a query filtered by identity before ranking — not after. That means your chunk store carries principal attributes, your retriever accepts a subject context and your evaluation suite includes negative permission cases.",
      },
      {
        heading: "Citations are a product feature",
        body: "Regulated users do not want vibes; they want receipts. Persist chunk IDs, document versions and deep links. Show them in the UI even when the model is confident. If you cannot cite it, do not claim it. Product teams that hide citations to look “magical” pay for it in trust debt during security and compliance review.",
      },
      {
        heading: "Evaluation beats prompt folklore",
        body: "Build a golden set from real tickets and measure faithfulness, refusal quality and latency. Gate releases on regressions. Prompt tweaks without evals are just redeploying hope. Include adversarial prompts that try to exfiltrate restricted content — those tests belong in CI beside unit tests.",
      },
      {
        heading: "Operate it like a service",
        body: "Track cost per answer, retrieval hit rates, citation click-through and human override frequency. When quality drifts, you need telemetry that points to data, retrieval or model changes — not a war room of screenshots.",
      },
    ],
  },
  {
    slug: "tokenizing-funds-without-breaking-compliance",
    title: "Tokenizing Funds Without Breaking Compliance",
    excerpt: "A practical architecture for aligning on-chain balances with legal books of record.",
    category: "RWA",
    date: "2026-04-02",
    readTime: "10 min",
    author: "Jordan Hale",
    authorRole: "Lead Blockchain Architect",
    relatedPosts: ["smart-contract-invariants-before-mainnet", "production-rag-for-regulated-data"],
    sections: [
      {
        heading: "The ledger is not the legal source of truth — until counsel says so",
        body: "Successful fund tokenization projects treat smart contracts as enforcement and synchronization layers. Cap tables, subscription docs and transfer agency rules still matter. Design for dual control and reconciliation from day one, with explicit owners for mismatches.",
      },
      {
        heading: "Encode transfer restrictions explicitly",
        body: "Whitelists, lockups and investor eligibility should be first-class. If compliance happens only in a UI, someone will bypass it with a raw transaction. Policy belongs in the settlement path, with tests that prove blocked transfers stay blocked.",
      },
      {
        heading: "Investor UX is part of the control environment",
        body: "Confusion creates support risk and operational exceptions. Clear statuses for pending KYC, settled trades and corporate actions reduce the chance humans invent parallel processes in email.",
      },
      {
        heading: "Plan corporate actions early",
        body: "Distributions, splits and forced transfers are where naive token models break. Model lifecycle events in the same sprint as issuance — not as a phase-two surprise after investors are onboard.",
      },
    ],
  },
  {
    slug: "agent-guardrails-that-operators-trust",
    title: "Agent Guardrails That Operators Trust",
    excerpt:
      "Autonomy is useful only when side effects are permissioned, observable and interruptible.",
    category: "AI Agents",
    date: "2026-03-18",
    readTime: "7 min",
    author: "Samir Okonkwo",
    authorRole: "Staff Platform Engineer",
    relatedPosts: [
      "production-rag-for-regulated-data",
      "clinical-ai-needs-workflow-not-just-models",
    ],
    sections: [
      {
        heading: "Separate reasoning from authority",
        body: "Let the model propose; let policy decide. Tool servers should enforce allowlists, argument schemas and approval requirements regardless of what the prompt says. If a prompt can widen permissions, you do not have a control — you have a suggestion box.",
      },
      {
        heading: "Make every run replayable",
        body: "Store inputs, tool calls, outputs and human decisions. When something goes wrong — and it will — you need forensics, not a vibes-based postmortem. Replay is also how you build regression suites from production incidents.",
      },
      {
        heading: "Prefer narrow agents with clear jobs",
        body: "A sprawling “do anything” agent is hard to evaluate and harder to secure. Compose specialist agents with explicit handoffs and shared audit context. Narrow jobs produce clearer SLOs and cleaner on-call ownership.",
      },
    ],
  },
  {
    slug: "smart-contract-invariants-before-mainnet",
    title: "Smart Contract Invariants Before Mainnet",
    excerpt:
      "Why invariant tests and economic threat models belong in the same sprint as feature work.",
    category: "Blockchain",
    date: "2026-02-09",
    readTime: "9 min",
    author: "Jordan Hale",
    authorRole: "Lead Blockchain Architect",
    relatedPosts: [
      "tokenizing-funds-without-breaking-compliance",
      "agent-guardrails-that-operators-trust",
    ],
    sections: [
      {
        heading: "Write the properties you refuse to violate",
        body: "Supply caps, access roles, pause behavior and solvency conditions should be encoded as tests that run on every commit. If an invariant only lives in a slide deck, it will not save you on mainnet.",
      },
      {
        heading: "Fuzz the edges humans will not imagine",
        body: "Hand-written unit tests catch the paths you already fear. Fuzzing and invariant suites explore the combinations attackers will find for free. Budget time for failing fuzz campaigns — they are the point.",
      },
      {
        heading: "Plan the pause",
        body: "Incident response for contracts includes who can pause, how upgrades are timelocked and how users are notified. Design that before the war room, not during it. Document it so ops is not guessing under pressure.",
      },
    ],
  },
  {
    slug: "clinical-ai-needs-workflow-not-just-models",
    title: "Clinical AI Needs Workflow, Not Just Models",
    excerpt:
      "Accuracy metrics mean little if the output does not fit how clinicians actually work.",
    category: "Healthcare",
    date: "2026-01-21",
    readTime: "6 min",
    author: "Dr. Priya Nair",
    authorRole: "Clinical Advisor",
    relatedPosts: ["production-rag-for-regulated-data", "agent-guardrails-that-operators-trust"],
    sections: [
      {
        heading: "Fit the note, don't invent a new app religion",
        body: "Clinicians already have too many tabs. The winning pattern is assistive surfaces inside existing EHR workflows with clear accept/edit/reject paths. If your product requires a new login ritual, expect adoption theater.",
      },
      {
        heading: "Gold sets need clinicians",
        body: "Outsourcing evaluation labels to generalists underestimates specialty nuance. Budget attending time for dataset creation — it is cheaper than a failed rollout and the only way to measure what “good” means in context.",
      },
      {
        heading: "Safety is operational",
        body: "Logging, break-glass access, model versioning and feedback loops are part of clinical safety. Treat them as product requirements, not IT backlog. Governance boards will ask; have answers with evidence.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((item) => item.slug === slug);
}

export function luxvoraArticles() {
  return blogPosts.filter((post) => post.links?.some((link) => link.to === "/luxvora"));
}
