import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/wavespace/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Services | BitDiff01",
  description:
    "Terms and conditions governing the use of the BitDiff01 website and digital solutions engineering services.",
};

const sections: LegalSection[] = [
  {
    num: "01",
    heading: "Acceptance of Terms",
    paragraphs: [
      "By accessing this website or engaging BitDiff01 Digital Agency LLC for software engineering services, you agree to be bound by these Terms of Services. Specific project deliverables, timelines, and pricing are governed by your signed Statement of Work (SOW) or Master Services Agreement (MSA).",
    ],
  },
  {
    num: "02",
    heading: "Scope of Services",
    paragraphs: [
      "BitDiff01 provides enterprise digital engineering services including custom ERP systems, multi-tenant SaaS platforms, full-stack web and mobile applications, AI workflow automation, AI-integrated software, and bespoke custom software development.",
      "Any work outside the agreed sprint scope or milestone specification requires written approval and may adjust timeline or fees.",
    ],
  },
  {
    num: "03",
    heading: "Client Responsibilities",
    paragraphs: [
      "Timely delivery relies on clear collaboration. Clients agree to:",
    ],
    bullets: [
      "Provide accurate requirements, brand assets, API credentials, and system access when needed.",
      "Designate a point of contact to review staging builds and provide feedback promptly.",
      "Ensure lawful rights to any third-party content, datasets, or software supplied to BitDiff01.",
    ],
  },
  {
    num: "04",
    heading: "Intellectual Property Ownership",
    paragraphs: [
      "Upon full payment of applicable invoices, clients receive 100% ownership of all custom source code, database schemas, system documentation, and deliverables created specifically for their project.",
      "BitDiff01 retains ownership of pre-existing internal libraries, reusable boilerplates, and general engineering know-how used across engagements, granting clients a perpetual license to use any such components embedded in their deliverables.",
    ],
  },
  {
    num: "05",
    heading: "Payments & Invoicing",
    paragraphs: [
      "Projects are billed according to agreed fixed-price milestones or recurring dedicated-team retainers specified in your SOW. Invoices are payable within the stated due period. BitDiff01 reserves the right to pause active work or staging access on materially overdue accounts.",
    ],
  },
  {
    num: "06",
    heading: "Confidentiality",
    paragraphs: [
      "Both parties agree to protect each other's non-public technical, financial, and business information and to use it solely to perform obligations under the active engagement.",
    ],
  },
  {
    num: "07",
    heading: "Warranties & Limitation of Liability",
    paragraphs: [
      "We warrant that our engineering services will be performed in a professional, workmanlike manner consistent with industry standards. To the maximum extent permitted by law, BitDiff01 is not liable for indirect, incidental, or consequential damages, and aggregate liability is capped at fees paid for the specific engagement during the preceding three (3) months.",
    ],
  },
  {
    num: "08",
    heading: "Termination & Governing Law",
    paragraphs: [
      "Either party may terminate an engagement with written notice as detailed in the applicable SOW. Completed and accepted work delivered prior to termination remains billable. These terms are governed by applicable laws of India, with disputes resolved first through good-faith discussion.",
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal · Terms"
      titleLead="Terms of"
      titleGray="Services"
      effectiveDate="December 20, 2026"
      intro="Clear, straightforward terms outlining how BitDiff01 Digital Agency LLC works with clients across website usage, project scoping, intellectual property ownership, and delivery responsibilities."
      currentPath="/terms-conditions"
      sections={sections}
    />
  );
}

