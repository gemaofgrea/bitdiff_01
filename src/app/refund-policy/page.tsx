import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/wavespace/LegalPageLayout";

export const metadata: Metadata = {
  title: "Refund Policy | BitDiff01",
  description:
    "Refund, cancellation, and milestone billing policy for BitDiff01 Digital Agency LLC software engineering services.",
};

const sections: LegalSection[] = [
  {
    num: "01",
    heading: "Overview",
    paragraphs: [
      "At BitDiff01 Digital Agency LLC, our engagements involve dedicated senior engineering time, systems architecture, and custom software delivery. This policy outlines how cancellations, unstarted milestones, and refund requests are handled fairly and transparently.",
    ],
  },
  {
    num: "02",
    heading: "Fixed-Price Milestone Projects",
    paragraphs: [
      "Payments for milestone-based ERP, SaaS, mobile app, web app, AI automation, and custom software projects are tied directly to defined deliverables.",
    ],
    bullets: [
      "Before work begins: If you cancel before kickoff or discovery starts, any unallocated advance deposit is eligible for a refund minus payment processing charges.",
      "Active milestones: Once engineering work for a milestone has started, fees cover allocated senior engineering hours and are generally non-refundable.",
      "Unstarted future milestones: You will not be billed for future milestones that have not begun after written cancellation notice.",
    ],
  },
  {
    num: "03",
    heading: "Dedicated Engineering Retainers",
    paragraphs: [
      "Monthly retainers reserve dedicated engineering capacity. You may cancel or pause a retainer prior to the next billing cycle with written notice (typically 15 days unless otherwise stated in your SOW). Partial-month refunds are not issued once a cycle has commenced, though our team completes work through the paid period.",
    ],
  },
  {
    num: "04",
    heading: "Third-Party Costs & Infrastructure",
    paragraphs: [
      "Pass-through expenses—including cloud hosting (AWS/GCP/Vercel), domain registrations, third-party SaaS/API licenses, app store fees, and AI/messaging API usage charges—are non-refundable once incurred on your behalf.",
    ],
  },
  {
    num: "05",
    heading: "Quality & Remediation Guarantee",
    paragraphs: [
      "If any delivered milestone does not reasonably match the approved specification in your SOW, notify us in writing within 7 business days of delivery. We will prioritize fixing the defect or misalignment at no additional charge before considering any refund request.",
    ],
  },
  {
    num: "06",
    heading: "How to Request a Refund",
    paragraphs: [
      "To request a cancellation review or refund, email hello@bitdiff01.com with your project name, invoice number, and reason for the request. Approved refunds are processed back to the original payment method within 7 to 10 business days (bank settlement times may vary).",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal · Billing"
      titleLead="Refund"
      titleGray="Policy"
      effectiveDate="December 20, 2026"
      intro="Transparent refund and cancellation guidelines for fixed-price milestone builds, dedicated engineering retainers, and pass-through infrastructure expenses at BitDiff01."
      currentPath="/refund-policy"
      sections={sections}
    />
  );
}

