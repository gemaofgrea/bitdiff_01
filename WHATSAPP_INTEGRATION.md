# WhatsApp Chat Integration Plan — BitDiff01

Reference guide for setting up a genuine, low-cost (or free) WhatsApp chat integration for **BitDiff01** when ready to implement.

---

## 1. Provider Comparison (Genuine / Meta-Approved)

| Option | Type | Platform Fee | Per-Message Cost (India +91, excl. 18% GST) | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Click-to-WhatsApp (`wa.me`)** | Official Meta URL redirect | **₹0** | **₹0** (all chats happen in WhatsApp Business App) | Immediate lead capture with zero API approval |
| **Meta Cloud API (Direct)** | Official Meta Developer API | **₹0** | Inbound: **Free** • First **1,000 service replies/mo: Free** • Marketing: ₹0.8631 • Utility / Auth / extra Service: ₹0.1150 | Lowest-cost API, custom webhooks & AI auto-replies |
| **AiSensy** | Official Meta BSP | ~₹1,500/mo entry | Meta rates (**0% markup**) | Ready-made team inbox, broadcasts, no-code bots |
| **Interakt** | Official Meta BSP | ~₹999–₹2,499/mo | Meta rates (minor markups on some tiers) | E-commerce / CRM-integrated inbox |

### Options to Avoid
- **Wati** (~$39–$59/mo) & **Twilio** (+`$0.005`/msg markup + USD billing) — higher cost than alternatives above.
- **Unofficial WhatsApp Web scrapers** — high risk of permanent phone number ban. *(Open-source tools like Evolution API are only safe when connected strictly to the official Meta Cloud API.)*

---

## 2. How to Get & Secure a WhatsApp Business Number

### Path 1 — Free WhatsApp Business App (Recommended First Step)
Takes ~5 minutes and works immediately with `wa.me` Click-to-Chat:

1. **Get a dedicated number:** Use a separate SIM / secondary mobile number (never expose your personal number). Any active prepaid/postpaid number able to receive SMS or a voice call works.
2. **Install the official app:** Download **WhatsApp Business** (by Meta/WhatsApp LLC) on Android or iOS.
3. **Verify the number:** Enter the number with country code and verify via SMS OTP or voice call.
4. **Configure BitDiff01 profile:**
   - Business name: `BitDiff01`
   - Category: Software / IT Services
   - Add description, email (`hello@bitdiff01.com`), website URL, and business hours.
5. **Enable free built-in tools:**
   - **Greeting message** for first-time website leads
   - **Away message** outside working hours
   - **Quick replies** for ERP / SaaS / Mobile / AI Automation inquiries
6. **Lock down security before publishing:**
   - **Settings → Account → Two-step verification:** enable 6-digit PIN + recovery email.
   - **Settings → Privacy:** set *About* and *Last Seen* to *My Contacts* or *Nobody*. Set *Profile Photo* to *Everyone* only if using the BitDiff01 logo.

### Path 2 — Meta WhatsApp Business Cloud API (Optional Upgrade)
- **Fresh API-only number (₹0 platform fee):**
  1. Go to `developers.facebook.com` → create a **Business** Meta App → add the **WhatsApp** product.
  2. Use Meta's **free test number** during development.
  3. Add your dedicated production number (must **not** be active on regular WhatsApp / Business App — delete it there first), verify via OTP, attach a payment method, and complete **Meta Business Verification** (registration/GST/utility bill).
- **Coexistence (keep mobile app + Cloud API on the same number):**
  - Requires **Embedded Signup** through an approved Meta Tech Provider / BSP (not raw DIY self-signup).
  - Manual phone replies stay free; automated API/template messages follow Meta's per-message rates.
  - Note: View-once media, disappearing messages, live location, and creating new mobile broadcast lists are disabled on coexistence numbers (API throughput typically capped at 20 msg/sec).

---

## 3. Legitimacy & Repo Audit Findings

- **`wa.me` / `api.whatsapp.com` safety:** Official Meta-owned domains (`faq.whatsapp.com`), end-to-end encrypted once chatting, zero third-party script or fraud risk when built directly inside this Next.js repo.
- **No malicious trackers in current repo:** `Reb2b` and `Apollo` lines in `src/app/clean_body.html` (lines 1094–1097) are empty comments only; `public/js/` has no WhatsApp or tracking scripts.

### Existing Issues Found (Must Fix)
1. **Old placeholder phone numbers** (`+16282657462` and `+447828725847`) still live in:
   - `src/app/clean_body.html` — line 642 (FAQ "Ask Questions" button)
   - `src/app/clean_body.html` — line 951 (footer "Call us" links)
   - `src/app/clean_body.html` — line 1085 (floating WhatsApp icon)
   - `clean_body.html` (root sync copy — must match `src/app/clean_body.html`)
   - `src/components/wavespace/ContactModal.tsx` — line 119
   - `src/components/wavespace/ContactSection.tsx` — line 69
   - `src/components/wavespace/Footer.tsx` — line 147
2. **Invalid `wa.me` format:** Current links include `+` (`wa.me/+16282657462`). Official Meta format requires **digits only**: `https://wa.me/91XXXXXXXXXX?text=...`.
3. **Missing link safety attribute:** `target="_blank"` WhatsApp links need `rel="noopener noreferrer"`.
4. **Leftover contact form config (`src/app/clean_body.html`, line 955):** Still contains external redirect `https://www.bitdiff01.com/success` and old `data-turnstile-sitekey` (`0x4AAAAAAAQTptj2So4dx43e`), with no local `/api/contact` handler yet (`src/app/api/` currently only has `health/route.ts`).

---

## 4. Planned Implementation Steps (When Ready)

### Phase 1 — Free Click-to-WhatsApp Widget (₹0)
- [ ] Add `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only, e.g., `91XXXXXXXXXX`) to `.env.local` (and centralize in `src/lib/constants.ts`).
- [ ] Replace all old placeholder numbers across:
  - `src/app/clean_body.html` & root `clean_body.html`
  - `src/components/wavespace/ContactModal.tsx`
  - `src/components/wavespace/ContactSection.tsx`
  - `src/components/wavespace/Footer.tsx`
- [ ] Fix URL format to `https://wa.me/<digits_only>?text=<url_encoded_message>` and add `rel="noopener noreferrer"`.
- [ ] Upgrade the floating WhatsApp icon into a lightweight BitDiff01 React mini chat popup:
  - Quick service pills (`ERP`, `SaaS`, `Mobile / Web App`, `AI Automation`, `Custom Software`)
  - Message input → opens WhatsApp with pre-filled structured lead text
- [ ] Remove leftover template `data-turnstile-sitekey` / external redirect or wire up `src/app/api/contact/route.ts`.

### Phase 2 — Optional Direct Meta Cloud API Upgrade
- [ ] Add environment variables to `.env.local` (never commit secrets):
  ```env
  WHATSAPP_TOKEN=
  WHATSAPP_PHONE_NUMBER_ID=
  WHATSAPP_VERIFY_TOKEN=
  WHATSAPP_APP_SECRET=
  ```
- [ ] Create `src/app/api/whatsapp/webhook/route.ts`:
  - `GET`: Meta webhook verification handshake (`hub.verify_token`, `hub.challenge`)
  - `POST`: Verify `X-Hub-Signature-256` with `WHATSAPP_APP_SECRET` and handle incoming messages
- [ ] Create `src/app/api/whatsapp/send/route.ts` to send replies/template messages via Graph API.
- [ ] Test end-to-end with Meta's free test number before attaching production number.

---

## 5. Info Needed to Resume

When ready to implement, provide:
1. Your **WhatsApp Business number** (country code + digits, e.g., `919XXXXXXXXX`).
2. Choice: **Phase 1 only (Free `wa.me` chat widget)**, **Phase 2 (Direct Meta Cloud API)**, or **both**.
3. Whether to keep one phone number or separate US/India numbers in the footer.

