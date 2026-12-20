import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { WavespaceRuntime } from "@/components/wavespace/WavespaceRuntime";

export const metadata: Metadata = {
  title: "About Us | BitDiff01",
  description:
    "Learn about BitDiff01 — an India-based enterprise digital solutions agency founded in 2024, engineering custom ERP systems, SaaS platforms, full-stack mobile & web apps, AI automation, and AI-integrated software.",
};

function extractSection(html: string, marker: string): string {
  const start = html.indexOf(marker);
  if (start === -1) return "";
  const end = html.indexOf("</section>", start);
  if (end === -1) return "";
  return html.slice(start, end + "</section>".length);
}

function rewriteHashLinksForSubpage(html: string): string {
  return html
    .replaceAll('href="#services"', 'href="/#services"')
    .replaceAll('href="#testimonials"', 'href="/#testimonials"')
    .replaceAll('href="#case-study"', 'href="/#case-study"')
    .replaceAll('href="#contactSec"', 'href="/#contactSec"');
}

const storyValues = [
  {
    num: "01",
    title: "Senior-led from day one",
    description:
      "Principal architects and engineers lead every project directly—from systems design and schema modeling to production deployment.",
  },
  {
    num: "02",
    title: "AI integrated into real workflows",
    description:
      "We build practical AI directly inside your software—smart copilots, RAG search, and workflow automation connected to your ERP and APIs.",
  },
  {
    num: "03",
    title: "Full IP & source code ownership",
    description:
      "No vendor lock-in. Every line of code, database architecture, and automation pipeline belongs 100% to your company.",
  },
  {
    num: "04",
    title: "Predictable 2-week sprints",
    description:
      "Clear milestone pricing, continuous staging builds, and transparent engineering communication with zero surprise invoices.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discover & Audit",
    description:
      "We analyze operational bottlenecks, existing software, data flows, and target business outcomes before writing a line of code.",
  },
  {
    num: "02",
    title: "Architect & Scope",
    description:
      "Complete system blueprint, database schema, AI integration plan, sprint timeline, and transparent fixed milestones.",
  },
  {
    num: "03",
    title: "Build & Ship",
    description:
      "Agile 2-week sprints delivering tested, production-ready modules deployed to staging so you review real progress every cycle.",
  },
  {
    num: "04",
    title: "Deploy & Scale",
    description:
      "Zero-downtime cloud launch, telemetry monitoring, automated CI/CD, and ongoing SLA engineering support.",
  },
];

const leadership = [
  {
    initials: "FP",
    role: "Founder & Principal Architect",
    focus: "Enterprise ERP systems, multi-tenant architecture & product strategy.",
  },
  {
    initials: "EA",
    role: "Engineering & AI Lead",
    focus: "AI workflow automation, RAG pipelines & high-throughput API engineering.",
  },
  {
    initials: "PC",
    role: "Full-Stack & Cloud Lead",
    focus: "SaaS platforms, cross-platform mobile apps & cloud DevOps infrastructure.",
  },
];

export default function AboutPage() {
  const filePath = path.join(process.cwd(), "src", "app", "clean_body.html");
  const rawHtml = fs.readFileSync(filePath, "utf8");

  const mainStart = rawHtml.indexOf('<main class="main-wrap home">');
  const footerStart = rawHtml.indexOf('<section class="footer-area">');

  const navAndWrapOpen = rewriteHashLinksForSubpage(
    mainStart !== -1 ? rawHtml.slice(0, mainStart) : ""
  ).replace(
    'href="/about" class="nav_link',
    'href="/about" aria-current="page" class="nav_link w--current'
  );

  const solutionsGridHtml = extractSection(
    rawHtml,
    '<section data-wf--section-client-logo-white--variant="base" class="section-client-logo home">'
  );
  const metricsHtml = extractSection(rawHtml, '<section class="section-marrix-home">');
  const awardsHtml = extractSection(rawHtml, '<section data-wf--awwward_sec--select-variant="base" class="awwward_sec">');
  const comparisonHtml = extractSection(rawHtml, '<section class="section-tradition">');
  const footerAndModals = rewriteHashLinksForSubpage(
    footerStart !== -1 ? rawHtml.slice(footerStart) : ""
  );

  const arrowSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none" class="arrow-16 blue-md-3"><path d="M11.5 6.77417L6.72534 11.5488L5.81468 10.6382L9.03469 7.41817H0.5V6.13017H9.03469L5.81468 2.91017L6.72534 1.99951L11.5 6.77417Z" fill="currentColor"></path></svg>`;

  const valuesGridHtml = storyValues
    .map(
      (item, idx) => `
      <div style="border-top:1px solid #0000001a;border-right:${idx % 2 === 0 ? "1px solid #0000001a" : "none"};padding:2.5rem 2rem;">
        <div class="text-13-px uppercase" style="color:#3f2fee;margin-bottom:1.25rem;">${item.num}</div>
        <h3 style="font-size:1.5rem;font-weight:700;line-height:1.3;letter-spacing:0;color:#1b1b1b;margin:0 0 0.75rem 0;">${item.title}</h3>
        <p style="font-size:1rem;font-weight:500;line-height:1.6;color:#5e5e63;margin:0;">${item.description}</p>
      </div>`
    )
    .join("");

  const processGridHtml = processSteps
    .map(
      (step, idx) => `
      <div style="border-top:1px solid #0000001a;border-right:${idx < 3 ? "1px solid #0000001a" : "none"};padding:2.5rem 2rem 2rem;">
        <div class="text-13-px uppercase" style="color:#7e7e81;margin-bottom:1.5rem;">/ ${step.num}</div>
        <h3 style="font-size:1.375rem;font-weight:700;line-height:1.3;letter-spacing:0;color:#1b1b1b;margin:0 0 0.75rem 0;">${step.title}</h3>
        <p style="font-size:0.975rem;font-weight:500;line-height:1.6;color:#5e5e63;margin:0;">${step.description}</p>
      </div>`
    )
    .join("");

  const leadershipGridHtml = leadership
    .map(
      (member, idx) => `
      <div style="border-top:1px solid #0000001a;border-right:${idx < 2 ? "1px solid #0000001a" : "none"};padding:2.5rem 2rem;">
        <div style="width:3rem;height:3rem;border:1px solid #0000001a;background:#1b1b1b;color:#ffffff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.875rem;letter-spacing:0.06em;margin-bottom:1.5rem;">${member.initials}</div>
        <h3 style="font-size:1.25rem;font-weight:700;line-height:1.3;letter-spacing:0;color:#1b1b1b;margin:0 0 0.5rem 0;">${member.role}</h3>
        <p style="font-size:0.975rem;font-weight:500;line-height:1.55;color:#5e5e63;margin:0;">${member.focus}</p>
      </div>`
    )
    .join("");

  const aboutPageHtml = `
    ${navAndWrapOpen}
    <main class="main-wrap home">
      <div class="gray-gradient-wrapper">
        <section class="hero-area" style="padding-bottom:5rem;">
          <div class="container is_hero">
            <div style="max-width:1080px;">
              <div class="text-13-px uppercase" style="color:#7e7e81;margin-bottom:1.5rem;">/ About BitDiff01</div>
              <h1 style="color:#1b1b1b;letter-spacing:-0.01em;margin:0;font-weight:700;line-height:1.14;">
                We engineer digital solutions <span class="is-gray">built to scale from day one</span>
              </h1>
              <p style="margin-top:2rem;max-width:720px;font-size:1.25rem;font-weight:500;line-height:1.6;color:#4b4b4f;">
                Founded in 2024 and based in India, BitDiff01 partners with high-growth startups and enterprises to build custom ERP systems, multi-tenant SaaS platforms, full-stack web &amp; mobile apps, and AI-integrated software.
              </p>
              <div style="margin-top:2.5rem;display:flex;flex-wrap:wrap;align-items:center;gap:1rem;">
                <a data-wf--main-button-md--variant="base" href="/schedule-a-call" class="button-arrow blue-md w-inline-block">
                  <div class="button-text blue-md-2">Schedule a call</div>
                  ${arrowSvg}
                </a>
                <a href="/#services" class="nav_link underline-trail c__black" style="padding:0.75rem 1.25rem;font-weight:600;">
                  <div>Explore solutions →</div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      ${metricsHtml}

      <section style="background:#ffffff;padding:6rem 0;">
        <div class="container cs">
          <div class="section-heading-wrapper">
            <div class="title-wrapper">
              <div class="text-13-px uppercase">/ Our Story</div>
              <h2 class="section-title">Engineering clarity over <span class="is-gray">agency noise</span></h2>
            </div>
            <div class="right-cta-wrap">
              <div class="_18-px med">Too many companies get stuck between fragile prototypes and slow legacy outsourcing. BitDiff01 gives you one senior engineering partner focused on production systems that last.</div>
            </div>
          </div>
          <div style="margin-top:3rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));border-left:1px solid #0000001a;border-right:1px solid #0000001a;border-bottom:1px solid #0000001a;">
            ${valuesGridHtml}
          </div>
        </div>
      </section>

      ${solutionsGridHtml}

      ${awardsHtml}

      ${comparisonHtml}

      <section style="background:#ffffff;padding:6rem 0;">
        <div class="container cs">
          <div class="section-heading-wrapper">
            <div class="title-wrapper">
              <div class="text-13-px uppercase">/ How We Work</div>
              <h2 class="section-title">From architecture to launch <span class="is-gray">without friction</span></h2>
            </div>
          </div>
          <div style="margin-top:3rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));border-left:1px solid #0000001a;border-right:1px solid #0000001a;border-bottom:1px solid #0000001a;">
            ${processGridHtml}
          </div>
        </div>
      </section>

      <section style="background:#fafafa;padding:6rem 0;border-top:1px solid #0000001a;">
        <div class="container cs">
          <div class="section-heading-wrapper">
            <div class="title-wrapper">
              <div class="text-13-px uppercase">/ Meet Our Founders</div>
              <h2 class="section-title">Small senior team, <span class="is-gray">direct ownership</span></h2>
            </div>
            <div class="right-cta-wrap">
              <a data-wf--main-button-md--variant="base" href="/schedule-a-call" class="button-arrow blue-md w-inline-block">
                <div class="button-text blue-md-2">Talk to our team</div>
                ${arrowSvg}
              </a>
            </div>
          </div>
          <div style="margin-top:3rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));border-left:1px solid #0000001a;border-right:1px solid #0000001a;border-bottom:1px solid #0000001a;background:#ffffff;">
            ${leadershipGridHtml}
          </div>
        </div>
      </section>
    </main>
    ${footerAndModals}
  `;

  return (
    <>
      <div
        dangerouslySetInnerHTML={{ __html: aboutPageHtml }}
        suppressHydrationWarning
      />
      <WavespaceRuntime />
    </>
  );
}
