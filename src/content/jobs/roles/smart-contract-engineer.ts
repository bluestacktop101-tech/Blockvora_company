import { defineJob } from "../shared";

export default defineJob({
  open: true,
  order: 30,
  slug: "smart-contract-engineer",
  title: "Senior Smart Contract Engineer",
  department: "Engineering",
  team: "Protocol",
  location: "Remote",
  type: "Full-time / Part-time",
  stage: "Senior",
  summary:
    "Build and maintain secure EVM contracts with a strong emphasis on correctness, testing and maintainability.",
  about:
    "Blockvora is a technology company focused on blockchain infrastructure, decentralized systems and intelligent software solutions. We are developing Luxvora, our proprietary real-world asset protocol designed to connect high-value physical assets with digital ownership infrastructure, fractional ownership and decentralized financial services. This role builds and maintains secure EVM contracts with a strong emphasis on correctness, testing and maintainability.",
  responsibilities: [
    "Develop and review Solidity contracts",
    "Implement token and settlement functionality",
    "Maintain reusable contract libraries and interfaces",
    "Write unit, fuzz and invariant tests",
    "Investigate vulnerabilities and remediate audit findings",
    "Optimize gas and storage usage",
    "Support deployment and upgrade planning",
    "Collaborate with protocol and security engineers",
  ],
  requirements: [
    "5+ years in software engineering",
    "3+ years developing smart contracts",
    "Strong Solidity and EVM knowledge",
    "Production contract development experience",
    "Understanding of token standards and access control",
    "Experience with Foundry or Hardhat",
    "Ability to debug transactions and review code",
  ],
  niceToHave: [
    "ERC-3643 or restricted tokens",
    "DeFi settlement or lending",
    "Formal verification and audit remediation",
    "Open-source contract contributions",
  ],
  techStack: ["Solidity", "Ethereum", "Arbitrum", "OpenZeppelin", "Foundry", "Hardhat", "Slither"],
  benefits: [
    "Opportunity to contribute to Luxvora from its foundational development stage",
    "Meaningful ownership of engineering decisions within your discipline",
    "Challenging work across RWA and distributed financial infrastructure",
    "Remote collaboration with a multidisciplinary engineering team",
    "Opportunities for long-term professional growth",
  ],
  hiringProcess: [
    "Application review",
    "Shortlisted candidates receive product documentation and technical evaluation details",
  ],
  howToApply: [
    "Updated CV or professional profile",
    "Portfolio or GitHub profile, where available",
    "Examples of previous work",
    "Availability and preferred engagement arrangement",
  ],
});
