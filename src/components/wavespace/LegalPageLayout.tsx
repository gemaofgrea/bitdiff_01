import fs from "fs";
import path from "path";
import { WavespaceRuntime } from "@/components/wavespace/WavespaceRuntime";

export interface LegalSection {
  num: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  eyebrow: string;
  titleLead: string;
  titleGray: string;
  effectiveDate: string;
  intro: string;
  currentPath: "/privacy-policy" | "/terms-conditions" | "/refund-policy";
  sections: LegalSection[];
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function rewriteHashLinksForSubpage(html: string): string {
  return html
    .replaceAll('href="#services"', 'href="/#services"')
    .replaceAll('href="#testimonials"', 'href="/#testimonials"')
    .replaceAll('href="#case-study"', 'href="/#case-study"')
    .replaceAll('href="#contactSec"', 'href="/#contactSec"');
}

export function LegalPageLayout({
  eyebrow,
  titleLead,
  titleGray,
  effectiveDate,
  intro,
  currentPath,
  sections,
}: LegalPageLayoutProps) {
  const filePath = path.join(process.cwd(), "src", "app", "clean_body.html");
  const rawHtml = fs.readFileSync(filePath, "utf8");

  const mainStart = rawHtml.indexOf('<main class="main-wrap home">');
  const footerStart = rawHtml.indexOf('<section class="footer-area">');

  const navAndWrapOpen = rewriteHashLinksForSubpage(
    mainStart !== -1 ? rawHtml.slice(0, mainStart) : ""
  );
  const footerAndModals = rewriteHashLinksForSubpage(
    footerStart !== -1 ? rawHtml.slice(footerStart) : ""
  );

  const policyLinks = [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-conditions", label: "Terms of Services" },
    { href: "/refund-policy", label: "Refund Policy" },
  ];

  const tabsHtml = policyLinks
    .map((item) => {
      const active = item.href === currentPath;
      return `<a href="${item.href}" style="padding:0.75rem 1.25rem;border:1px solid ${active ? "#1b1b1b" : "#0000001a"};background:${active ? "#1b1b1b" : "#ffffff"};color:${active ? "#ffffff" : "#1b1b1b"};font-size:0.875rem;font-weight:600;text-decoration:none;display:inline-flex;align-items:center;">${item.label}</a>`;
    })
    .join("");

  const sectionsHtml = sections
    .map((sec, idx) => {
      const paras = sec.paragraphs
        .map(
          (p) =>
            `<p style="font-size:1rem;font-weight:500;line-height:1.7;color:#4b4b4f;margin:0 0 0.9rem 0;">${escapeHtml(p)}</p>`
        )
        .join("");

      const bullets = sec.bullets?.length
        ? `<ul style="margin:0.5rem 0 0.5rem 0;padding-left:1.25rem;display:flex;flex-direction:column;gap:0.5rem;color:#4b4b4f;font-size:0.975rem;line-height:1.6;list-style-type:disc;">${sec.bullets
            .map((b) => `<li>${escapeHtml(b)}</li>`)
            .join("")}</ul>`
        : "";

      return `
        <div style="border-top:1px solid #0000001a;padding:2.5rem 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem 3rem;${idx === sections.length - 1 ? "border-bottom:1px solid #0000001a;" : ""}">
          <div>
            <div class="text-13-px uppercase" style="color:#3f2fee;margin-bottom:0.75rem;">/ ${escapeHtml(sec.num)}</div>
            <h2 style="font-size:1.5rem;font-weight:700;line-height:1.3;letter-spacing:0;color:#1b1b1b;margin:0;">${escapeHtml(sec.heading)}</h2>
          </div>
          <div>
            ${paras}
            ${bullets}
          </div>
        </div>`;
    })
    .join("");

  const pageHtml = `
    ${navAndWrapOpen}
    <main class="main-wrap home">
      <div class="gray-gradient-wrapper">
        <section class="hero-area" style="padding-bottom:4rem;">
          <div class="container is_hero">
            <div style="max-width:960px;">
              <div class="text-13-px uppercase" style="color:#7e7e81;margin-bottom:1.25rem;">/ ${escapeHtml(eyebrow)}</div>
              <h1 style="color:#1b1b1b;letter-spacing:-0.01em;margin:0;font-weight:700;line-height:1.14;">
                ${escapeHtml(titleLead)} <span class="is-gray">${escapeHtml(titleGray)}</span>
              </h1>
              <p style="margin-top:1.75rem;max-width:740px;font-size:1.125rem;font-weight:500;line-height:1.65;color:#4b4b4f;">
                ${escapeHtml(intro)}
              </p>
              <div style="margin-top:1.5rem;font-size:0.875rem;font-weight:600;color:#7e7e81;">
                Last updated: ${escapeHtml(effectiveDate)} · BitDiff01 Digital Agency LLC
              </div>
              <div style="margin-top:2rem;display:flex;flex-wrap:wrap;gap:0.65rem;">
                ${tabsHtml}
              </div>
            </div>
          </div>
        </section>
      </div>

      <section style="background:#ffffff;padding:4rem 0 6rem;">
        <div class="container cs">
          ${sectionsHtml}
          <div style="margin-top:3rem;padding:2rem;border:1px solid #0000001a;background:#fafafa;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.5rem;">
            <div>
              <div class="text-13-px uppercase" style="color:#7e7e81;margin-bottom:0.5rem;">/ Questions</div>
              <div style="font-size:1.25rem;font-weight:700;color:#1b1b1b;">Need clarification on this policy?</div>
              <div style="font-size:0.95rem;color:#5e5e63;margin-top:0.25rem;">Reach us anytime at <a href="mailto:hello@bitdiff01.com" style="color:#3f2fee;font-weight:600;text-decoration:underline;">hello@bitdiff01.com</a>.</div>
            </div>
            <a data-wf--main-button-md--variant="base" href="/#contactSec" class="button-arrow blue-md w-inline-block">
              <div class="button-text blue-md-2">Contact us</div>
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none" class="arrow-16 blue-md-3"><path d="M11.5 6.77417L6.72534 11.5488L5.81468 10.6382L9.03469 7.41817H0.5V6.13017H9.03469L5.81468 2.91017L6.72534 1.99951L11.5 6.77417Z" fill="currentColor"></path></svg>
            </a>
          </div>
        </div>
      </section>
    </main>
    ${footerAndModals}
  `;

  return (
    <>
      <div
        dangerouslySetInnerHTML={{ __html: pageHtml }}
        suppressHydrationWarning
      />
      <WavespaceRuntime />
    </>
  );
}

