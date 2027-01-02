import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { SITE, COMPANY, COMPANY_INFO_PATH } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/content-jsonld";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Lion Risk Management Solutions collects, uses, and protects your personal data under UK GDPR.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    title: "Privacy Policy",
    description: "How Lion Risk Management Solutions collects, uses, and protects your personal data under UK GDPR.",
    url: "/privacy",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description: "How Lion Risk Management Solutions collects, uses, and protects your personal data under UK GDPR.",
    images: [DEFAULT_OG_IMAGE],
  },
};

const LAST_UPDATED = "2 January 2027";

export default function PrivacyPage() {
  return (
    <div className="bg-white text-slate-800">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Privacy Policy" }]} />

      {/* Header */}
      <section
        className="relative isolate overflow-hidden py-20 pt-36"
        style={{ background: "linear-gradient(135deg,#0a1628 0%,#0f2040 55%,#0a1628 100%)" }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "46px 46px" }} />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: "#00c9a7" }}>Legal</span>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-base" style={{ color: "rgba(186,230,253,0.7)" }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6">
        <div className="prose prose-slate max-w-none">

          <Section title="1. Who we are">
            <p>
              Lion Risk Management Solutions (&ldquo;Lion RMS&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is the data controller responsible for your personal data.
            </p>
            <p className="mt-3">
              <strong>Registered name:</strong> {COMPANY.legalName}<br />
              <strong>Company number:</strong> {COMPANY.number}<br />
              <strong>Email:</strong> <a href={SITE.emailHref} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">{SITE.email}</a><br />
              <strong>Phone:</strong> <a href={SITE.phoneHref} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">{SITE.phone}</a>
            </p>
            {/*
             * The registered office is deliberately NOT repeated here. It is a
             * residential address and appears on one page only — see
             * lib/site.ts COMPANY and tests/site-quality.test.mjs, which fails
             * the build if it appears anywhere else.
             */}
            <p className="mt-3">
              Full statutory particulars, including our registered office, are on our{" "}
              <Link href={COMPANY_INFO_PATH} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">
                company information page
              </Link>.
            </p>
          </Section>

          <Section title="2. What data we collect">
            <p>We may collect the following categories of personal data:</p>
            <ul className="mt-3 space-y-1.5 list-disc pl-5">
              <li><strong>Contact data:</strong> name, email address, phone number</li>
              <li><strong>Business data:</strong> company name, job title, premises address</li>
              <li><strong>Enquiry data:</strong> the content of messages you send us via our contact form or email, the page of this website you used the form from and, if you came to the form from one of our free templates, a tag that says which one</li>
              <li><strong>Self-check data:</strong> if you ask for your Free Compliance Self-Check result to be emailed to you, your email address, your score and the questions you answered &ldquo;no&rdquo; to</li>
              <li><strong>Checklist emails data:</strong> if you ask for our emails on a free download page, your email address, your company name if you give it, the page you were on and the words you agreed to</li>
              <li><strong>Order data:</strong> if you buy training online, your name, email address, invoice address, what you bought and, if you buy for a business, its name. You type your card details on a page run by Stripe, and we never see your card number</li>
              <li><strong>Technical data:</strong> when you visit this website, our hosting provider, Vercel, processes your IP address and browser details in its server logs so that pages can be delivered and the site kept secure. We do not use this to identify you</li>
              <li><strong>Optional advertising measurement:</strong> if you allow it, OpenAI receives an ad-click identifier, browser reference, event details (such as a successful enquiry), technical information and, when supported, hashed contact identifiers. We do not intentionally send enquiry messages or assessment contents to OpenAI.</li>
              <li><strong>Communication data:</strong> records of emails and calls between us</li>
            </ul>
            <p className="mt-3">
              We do not collect special category data (such as health, racial or ethnic origin, or criminal records) unless specifically required and agreed with you for a particular service.
            </p>
          </Section>

          <Section title="3. How we collect your data">
            <ul className="space-y-1.5 list-disc pl-5">
              <li>When you fill in our contact form</li>
              <li>When you email or call us directly</li>
              <li>When you ask for your Free Compliance Self-Check result to be emailed to you</li>
              <li>When you ask for our checklist emails on a free download page</li>
              <li>When you buy training on our training web app, learn.lionrms.uk</li>
              <li>Automatically through hosting server logs and, only with your permission, optional advertising measurement (see section 10)</li>
              <li>When we carry out a site visit or assessment and you provide us with information</li>
            </ul>
          </Section>

          <Section title="4. How we use your data">
            <p>We use your personal data for the following purposes:</p>
            <table className="mt-3 w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-2 pr-4 text-left font-semibold text-slate-700">Purpose</th>
                  <th className="py-2 text-left font-semibold text-slate-700">Lawful basis (UK GDPR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Responding to your enquiry", "Legitimate interests / Contract"],
                  ["Providing consultancy services", "Contract"],
                  ["Taking your online order and payment, opening the training and giving you an invoice", "Contract / Legal obligation"],
                  ["Sending you a quote or proposal", "Contract / Legitimate interests"],
                  ["Maintaining a record of assessments carried out", "Legal obligation / Legitimate interests"],
                  ["Sending service-related updates (non-marketing)", "Legitimate interests"],
                  ["Sending you new checklists, safety tips and news about our services and training, if you asked for them", "Consent"],
                  ["Understanding how our pages perform in Google search (aggregate Search Console data)", "Legitimate interests"],
                  ["Measuring which ChatGPT ads lead to a successful enquiry", "Consent"],
                  ["Complying with legal or regulatory obligations", "Legal obligation"],
                ].map(([purpose, basis]) => (
                  <tr key={purpose}>
                    <td className="py-2 pr-4 text-slate-600">{purpose}</td>
                    <td className="py-2 text-slate-500">{basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-slate-500">
              We do not use your data for automated decision-making or profiling.
            </p>
          </Section>

          <Section title="5. Marketing">
            <p>
              We will only send you marketing communications if you have given us your explicit consent, or if you are an existing client and the communication relates to similar services (&ldquo;soft opt-in&rdquo; under PECR).
            </p>
            <p className="mt-3">
              The free download pages have an optional box where you can ask for new checklists, safety tips and news about our services and training. We only add you if you tick the box, and you can download everything without it.
            </p>
            <p className="mt-3">
              You can opt out at any time by replying to the email, by emailing <a href={SITE.emailHref} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">{SITE.email}</a>.
            </p>
          </Section>

          <Section title="6. Who we share your data with">
            <p>We do not sell your personal data. We may share it with:</p>
            <ul className="mt-3 space-y-1.5 list-disc pl-5">
              <li><strong>Service providers:</strong> email tools, website hosting (Vercel) and form processing (Formspree), which handles what you send through our contact form, the self-check email option and the checklist emails box</li>
              <li><strong>OpenAI:</strong> if you consent, receives optional advertising measurement information to match successful enquiries to advertising and measure and improve its advertising services. Lion RMS and OpenAI generally act as independent data controllers for this information; for restricted processing OpenAI acts as our processor. See <a href="https://openai.com/policies/privacy-policy/" className="text-teal-700 underline">OpenAI’s privacy policy</a> and <a href="https://openai.com/policies/ad-tools-dpa/" className="text-teal-700 underline">Ad Tools Data Processing Addendum</a>.</li>
              <li><strong>Stripe:</strong> takes card payments for online training orders. It receives your card details, your email address and what you bought, and also uses some of these for its own legal duties and to prevent fraud</li>
              <li><strong>Professional advisors:</strong> accountants, insurers, legal advisors where necessary</li>
              <li><strong>Regulators or authorities:</strong> where required by law (e.g. HSE, local fire authority)</li>
            </ul>
            <p className="mt-3">
              Where a provider acts as our processor, we require it to handle your data securely and in accordance with our instructions. Some providers also process data under their own privacy policies.
            </p>
          </Section>

          <Section title="7. International transfers">
            <p>
              Some of our service providers are based outside the UK. Where data is transferred outside the UK, we use applicable safeguards (for example, Standard Contractual Clauses or adequacy decisions). The OpenAI Ad Tools Data Processing Addendum includes the UK transfer terms for eligible advertising data sent to OpenAI in the US.
            </p>
          </Section>

          <Section title="8. How long we keep your data">
            <table className="mt-3 w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-2 pr-4 text-left font-semibold text-slate-700">Data type</th>
                  <th className="py-2 text-left font-semibold text-slate-700">Retention period</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Enquiries, contact form and self-check submissions that do not lead to a contract", "Only as long as needed to reply and deal with any follow-up (see the note below)"],
                  ["Checklist emails", "Until you ask us to stop. We then keep only your email address, so that we do not email you again by mistake"],
                  ["Client records and assessment reports", "7 years from end of contract"],
                  ["Invoices and financial records", "6 years from the end of the financial year they relate to (HMRC requirement), longer where the law requires"],
                  ["Online training orders that were paid", "7 years from payment"],
                  ["Online training orders that were started but not paid", "Up to about 30 days"],
                  ["Email correspondence with clients", "7 years"],
                  ["Search Console performance data (aggregate, held by Google)", "16 months, as set by Google"],
                  ["Advertising measurement cookies", "Ad-click reference: 30 days; browser reference: 365 days; both removed on withdrawal. Consent preference: up to 180 days."],
                  ["Website server logs (held by Vercel)", "A short period set by Vercel, typically between one hour and a few days"],
                ].map(([type, period]) => (
                  <tr key={type}>
                    <td className="py-2 pr-4 text-slate-600">{type}</td>
                    <td className="py-2 text-slate-500">{period}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-slate-500">
              A copy of each enquiry reaches us by email. Our form provider, Formspree, also keeps its own archive of submissions for as long as its service plan allows. We do not keep enquiry data for longer than is needed for the purpose it was given. After the retention period, data is securely deleted or anonymised.
            </p>
          </Section>

          <Section title="9. Your rights under UK GDPR">
            <p>You have the following rights in relation to your personal data:</p>
            <ul className="mt-3 space-y-2 list-disc pl-5">
              <li><strong>Right of access</strong> — request a copy of the data we hold about you</li>
              <li><strong>Right to rectification</strong> — ask us to correct inaccurate or incomplete data</li>
              <li><strong>Right to erasure</strong> — ask us to delete your data in certain circumstances</li>
              <li><strong>Right to restrict processing</strong> — ask us to pause processing of your data</li>
              <li><strong>Right to data portability</strong> — receive your data in a portable format where applicable</li>
              <li><strong>Right to object</strong> — object to processing based on legitimate interests or for direct marketing</li>
              <li><strong>Rights related to automated decision-making</strong> — we do not carry out automated decision-making, so this is unlikely to apply</li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, email us at{" "}
              <a href={SITE.emailHref} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">{SITE.email}</a>. We will respond within one calendar month.
            </p>
          </Section>

          <Section title="10. Cookies and similar technologies">
            <p>
              We use a small browser-storage entry to remember your advertising measurement choice for up to 180 days. Optional OpenAI advertising measurement loads only if you choose Allow measurement. If you decline, the advertising pixel is not loaded; you can still use the entire website.
            </p>
            <p className="mt-3">
              When you allow measurement, the OpenAI pixel sets first-party cookies named <code>__oppref</code> (ad-click reference, 30 days) and <code>__obref</code> (random browser reference, 365 days). Supported contact identifiers may be hashed in the browser for matching. We use this for advertising measurement and opt the enquiry event out of future user-level personalisation. OpenAI’s retention of received event data is separate from browser cookie lifetimes and is governed by its agreement and applicable data protection law. We will retain advertising reports only as needed to evaluate and account for our campaigns.
            </p>
            <p className="mt-3">
              You may withdraw consent at any time using the Advertising cookie settings button in the footer. This stops further measurement and removes the measurement cookies; it does not undo processing that occurred before withdrawal.
            </p>
            <p className="mt-3">
              We use Google Search Console, which shows us aggregated information about how our pages appear and are clicked in Google search. That information does not identify you.
            </p>
            <p className="mt-3">
              The free templates can be downloaded without giving us your name or email address. If you use the WhatsApp button to contact us, your message is handled by WhatsApp under its own terms and privacy policy, and we receive only what you send.
            </p>
          </Section>

          <Section title="11. How to make a complaint">
            <p>
              If you are unhappy with how we have handled your data, please contact us first at{" "}
              <a href={SITE.emailHref} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">{SITE.email}</a> so we can try to resolve it.
            </p>
            <p className="mt-3">
              You also have the right to lodge a complaint with the UK supervisory authority:
            </p>
            <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm">
              <strong>Information Commissioner&rsquo;s Office (ICO)</strong><br />
              Website: <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline underline-offset-2 hover:text-teal-800">ico.org.uk</a><br />
              Helpline: 0303 123 1113
            </div>
          </Section>

          <Section title="12. People who take our online training">
            <p>
              This section is about our training web app, learn.lionrms.uk. Your employer, or the organisation that gave you the course, decides who takes the training and is the data controller for your training records. We keep the records for them and use them to run the training.
            </p>
            <ul className="mt-3 space-y-1.5 list-disc pl-5">
              <li><strong>What we keep:</strong> your name, your work email address if we are given one, the courses you were given, your progress, test and drill scores, dates, your certificate, the emails we send you, and when you sign in. If a manager chooses to use an authenticator app as well, we also keep what is needed to check it</li>
              <li><strong>Who can see it:</strong> the managers your employer chooses, and Lion RMS</li>
              <li><strong>Checking a certificate:</strong> anyone who has your certificate number can check it online. They see your initials, your employer, the course and the date you finished, but not your full name or score</li>
              <li><strong>Companies that help us:</strong> Vercel runs the web app, Supabase holds the records in London, and Resend sends the emails</li>
              <li><strong>How long we keep it:</strong> we delete a learner&rsquo;s records 12 months after their last course, once their employer has had at least 28 days&rsquo; notice. We delete a manager&rsquo;s account 30 days after their sign-in is turned off. Backups made earlier can hold a copy for longer, and your employer may keep its own copy of your results</li>
              <li><strong>Cookie:</strong> the web app uses one cookie, to keep you signed in for up to 12 hours. It is not used for tracking or advertising</li>
            </ul>
            <p className="mt-3">
              <strong>If you bought a course for yourself:</strong> Lion RMS is the data controller for your training records. Nobody else is given them, and the online certificate check shows no employer. We email you at least 28 days before we delete them. To see, correct or delete them, email us.
            </p>
            <p className="mt-3">
              If your employer gave you the course: to see, correct or delete your training records, ask your employer first. You can also email us, and we will help your employer to deal with it.
            </p>
          </Section>

          <Section title="13. Changes to this policy">
            <p>
              We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at the top of this page will reflect any changes. We will notify existing clients of material changes by email.
            </p>
          </Section>

          <div className="mt-12 rounded-2xl border border-slate-100 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-700">Questions about this policy?</p>
            <p className="mt-1 text-sm text-slate-500">
              Contact us at <a href={SITE.emailHref} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">{SITE.email}</a> or call <a href={SITE.phoneHref} className="text-teal-700 underline underline-offset-2 hover:text-teal-800">{SITE.phone}</a>.
            </p>
            <Link href="/contact" className="mt-4 inline-flex rounded-full px-6 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #0a1628, #0f2040)" }}>
              Get in Touch →
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">{title}</h2>
      <div className="text-slate-600 leading-relaxed">{children}</div>
    </div>
  );
}
