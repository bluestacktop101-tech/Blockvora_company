import { defineJob } from "../shared";

export default defineJob({
  open: true,
  order: 70,
  slug: "security-engineer",
  title: "Senior Security Engineer",
  department: "Engineering",
  team: "Security",
  location: "Remote",
  type: "Full-time / Part-time",
  stage: "Senior",
  summary:
    "Help engineering teams identify and mitigate security risks throughout the product development lifecycle.",
  about:
    "Blockvora is a technology company focused on blockchain infrastructure, decentralized systems and intelligent software solutions. We are developing Luxvora, our proprietary real-world asset protocol designed to connect high-value physical assets with digital ownership infrastructure, fractional ownership and decentralized financial services. This role helps engineering teams identify and mitigate security risks throughout the product development lifecycle.",
  responsibilities: [
    "Lead threat modeling and security design reviews",
    "Review application and smart contract security controls",
    "Develop security testing and remediation practices",
    "Assess authentication and authorization designs",
    "Support vulnerability management and incident response",
    "Coordinate external security assessments",
    "Improve secure development practices and documentation",
    "Communicate risks and remediation priorities",
  ],
  requirements: [
    "5+ years in security or software engineering",
    "Experience with application security and threat modeling",
    "Knowledge of common web and blockchain vulnerabilities",
    "Experience reviewing code and security architecture",
    "Understanding of cryptography and access control",
    "Ability to reproduce and explain vulnerabilities safely",
    "Strong technical communication skills",
  ],
  niceToHave: [
    "Solidity security and audit experience",
    "Fuzzing and formal verification",
    "Cloud security and incident response",
    "Financial infrastructure security",
  ],
  techStack: ["Solidity", "EVM", "Slither", "Foundry", "SAST/DAST", "Cloud security tooling"],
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
