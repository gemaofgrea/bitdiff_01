import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/wavespace/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | BitDiff01",
  description:
    "How BitDiff01 Digital Agency LLC collects, uses, stores, and protects personal and project information.",
};

const sections: LegalSection[] = [
  {
    num: "01",
    heading: "Information We Collect",
    paragraphs: [
      "When you visit our website, submit a project inquiry, or engage BitDiff01 Digital Agency LLC for engineering services, we may collect information you voluntarily provide and basic technical diagnostics.",
    ],
    bullets: [
      "Contact details such as your full name, work email address, phone/WhatsApp number, and company name.",
      "Project brief details, budget range, referral source, and technical requirements you share via forms or calls.",
      "Basic device, browser, and page-request metadata needed to keep our website secure and fast.",
    ],
  },
  {
    num: "02",
    heading: "How We Use Your Information",
    paragraphs: [
      "We use collected information strictly to deliver, improve, and support our digital solutions and client communications.",
    ],
    bullets: [
      "Responding to project inquiries, scoping proposals, and scheduling discovery calls.",
      "Delivering ERP, SaaS, web/mobile app, AI automation, and custom software engagements.",
      "Sending essential service updates, billing notices, and post-launch support communications.",
      "Protecting our website and client systems from abuse, spam, or unauthorized access.",
    ],
  },
  {
    num: "03",
    heading: "Data Sharing & Third Parties",
    paragraphs: [
      "We do not sell, rent, or trade your personal information to third parties. We only share data with trusted infrastructure providers needed to operate our website and deliver contracted work (such as cloud hosting, email delivery, and analytics tools) under confidentiality obligations, or when required by law.",
    ],
  },
  {
    num: "04",
    heading: "Client Data & Confidentiality",
    paragraphs: [
      "Any proprietary codebases, databases, API credentials, business records, or AI prompts shared during a project are treated as strictly confidential. Access is restricted on a need-to-know basis to senior engineers assigned to your engagement.",
    ],
  },
  {
    num: "05",
    heading: "Data Security & Retention",
    paragraphs: [
      "We apply industry-standard security controls including encryption in transit, role-based access controls (RBAC), and secure credential management. We retain personal data only as long as necessary to fulfill the purpose it was collected for or to meet legal and accounting requirements.",
    ],
  },
  {
    num: "06",
    heading: "Your Privacy Rights",
    paragraphs: [
      "You may request access to, correction of, or deletion of your personal information held by BitDiff01 at any time by emailing hello@bitdiff01.com. We will respond within a reasonable timeframe consistent with applicable data protection laws.",
    ],
  },
  {
    num: "07",
    heading: "Policy Updates",
    paragraphs: [
      "We may update this Privacy Policy periodically as our services or legal obligations evolve. Revisions will be posted on this page with an updated effective date.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal · Privacy"
      titleLead="Privacy"
      titleGray="Policy"
      effectiveDate="December 20, 2026"
      intro="Your privacy matters. This policy explains what information BitDiff01 Digital Agency LLC collects, how we use it, and the safeguards we maintain across our website and engineering engagements."
      currentPath="/privacy-policy"
      sections={sections}
    />
  );
}

