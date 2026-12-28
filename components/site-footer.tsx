import Link from "next/link";
import { FooterColumns } from "@/components/footer-link-group";
import { auditHref } from "@/lib/cta";
import { SITE_EMAIL, SITE_INSTAGRAM, SITE_LINKEDIN, SITE_NAME } from "@/lib/site";

/** Top 10 shown first; remainder behind “Show more”. */
const serviceLinks = [
  { href: "/services", label: "All QA services" },
  { href: "/services/manual-testing", label: "Manual & exploratory testing" },
  { href: "/services/playwright-automation", label: "Playwright automation" },
  { href: "/services/api-testing", label: "API testing" },
  { href: "/mobile-app-testing", label: "Mobile app testing" },
  { href: "/ecommerce-testing-services", label: "Shopify & e-commerce testing" },
  { href: "/chatbot-testing-services", label: "AI chatbot testing" },
  { href: "/bug-bash-testing", label: "Bug Bash ($499)" },
  { href: "/real-user-testing", label: "Real User Test ($299)" },
  { href: "/google-play-closed-testing", label: "Google Play launch QA ($149)" },
  { href: "/qa-release-check", label: "1-week QA trial ($449)" },
  // More
  { href: "/white-label-qa", label: "White-label QA for agencies" },
  { href: "/app-launch-testing", label: "App launch testing (fixed price)" },
  { href: "/accessibility-testing-services", label: "Accessibility testing (WCAG)" },
  { href: "/ada-compliance-website-testing", label: "ADA compliance testing" },
  { href: "/shopify-accessibility-check", label: "Free Shopify accessibility check" },
  { href: "/website-accessibility-audit", label: "Website accessibility audit" },
  { href: "/security-testing-services", label: "Security testing (OWASP)" },
  { href: "/web-application-security-testing", label: "Web app security testing" },
  { href: "/ai", label: "AI testing" },
  { href: "/manual-testing-services", label: "Manual testing services" },
  { href: "/automation-testing-services", label: "Automation testing" },
  { href: "/api-testing-services", label: "API testing services" },
  { href: "/saas-testing-services", label: "SaaS testing" },
  { href: "/services/performance-testing", label: "Performance testing" },
  { href: "/ai-qa-testing", label: "AI QA / AI SQA" },
  { href: "/qa-as-a-service", label: "QA as a service" },
  { href: "/software-quality-assurance", label: "Software quality assurance" },
  { href: "/test-automation-company", label: "Test automation company" },
  { href: "/quality-assurance-services", label: "Quality assurance services" },
  { href: "/sqa-services", label: "SQA services" },
  { href: "/qa-qc-services", label: "QA QC services" },
  { href: "/regression-testing-services", label: "Regression testing" },
  { href: "/functional-testing-services", label: "Functional testing" },
  { href: "/end-to-end-testing", label: "End-to-end testing" },
  { href: "/continuous-testing-services", label: "Continuous testing" },
  { href: "/web-application-testing", label: "Web application testing" },
  { href: "/fintech-testing-services", label: "Fintech testing" },
  { href: "/exploratory-testing-services", label: "Exploratory testing" },
  { href: "/cross-browser-testing", label: "Cross-browser testing" },
  { href: "/dedicated-qa-team", label: "Dedicated QA team" },
  { href: "/offshore-qa-testing", label: "Offshore QA" },
  { href: "/ios-app-testing", label: "iOS app testing" },
  { href: "/android-app-testing", label: "Android app testing" },
] as const;

const otherServiceLinks = [
  { href: "/more-services", label: "All other services" },
  { href: "/ai-chatbot-development", label: "AI chatbots & automation" },
  { href: "/ai-automation-agency", label: "AI automation" },
  { href: "/ai-development", label: "Websites & MVPs" },
  { href: "/ai-support-sales", label: "AI + human support & sales teams" },
  { href: "/customer-support-outsourcing", label: "Customer support outsourcing" },
  { href: "/shopify-customer-support-outsourcing", label: "Shopify customer support" },
  { href: "/appointment-setting-services", label: "Appointment setting & SDR" },
  { href: "/hire-remote-agents", label: "Hire remote agents by role" },
  { href: "/hire-ai-ml-engineers", label: "Hire AI/ML engineers" },
] as const;

const companyLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Case studies" },
  { href: "/white-label-qa", label: "For agencies" },
  { href: "/blog", label: "Blog" },
  { href: "/tools", label: "Free tools" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/become-a-tester", label: "Careers / Join us" },
] as const;

/** Top 10 shown first; remainder behind “Show more”. */
const marketLinks = [
  { href: "/qa-services-usa", label: "United States" },
  { href: "/qa-services-uk", label: "United Kingdom" },
  { href: "/qa-services-europe", label: "Europe" },
  { href: "/qa-services-germany", label: "Germany" },
  { href: "/qa-services-canada", label: "Canada" },
  { href: "/qa-services-australia", label: "Australia" },
  { href: "/qa-services-uae", label: "UAE (Dubai, Abu Dhabi)" },
  { href: "/qa-services-saudi-arabia", label: "Saudi Arabia" },
  { href: "/remote-qa-services", label: "Remote QA services" },
  { href: "/outsourced-qa", label: "Outsourced QA" },
  { href: "/hire-qa-testers", label: "Hire QA testers" },
  { href: "/qa-agency", label: "QA agency" },
  { href: "/best-qa-company", label: "Best QA company" },
  // More
  { href: "/qa-retainer-vs-hiring", label: "Retainer vs hiring" },
  { href: "/software-testing-company", label: "Testing company" },
  { href: "/software-testing-services", label: "Software testing services" },
  { href: "/qa-outsourcing", label: "QA outsourcing" },
  { href: "/playwright-testing-company", label: "Playwright testing company" },
  { href: "/qa-agency-lahore", label: "QA agency Lahore" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  const brand = (
    <div className="md:col-span-2 lg:col-span-1">
      <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
        {SITE_NAME}
      </p>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
        QA testing for SaaS teams, Shopify stores and agencies. Manual and
        automated testing, with every bug reported with steps and video.
      </p>
      <a
        href={`mailto:${SITE_EMAIL}`}
        className="mt-4 inline-block text-sm font-medium text-white transition-colors hover:text-blue-300"
      >
        {SITE_EMAIL}
      </a>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href={auditHref("footer-contact")}
          className="inline-flex rounded-lg bg-brand px-3.5 py-2 text-sm font-bold text-white hover:bg-brand-bright"
        >
          Get a free QA audit
        </Link>
        <a
          href={SITE_LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white transition-colors hover:border-blue-400/40 hover:bg-white/10"
        >
          LinkedIn
        </a>
        <a
          href={SITE_INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white transition-colors hover:border-blue-400/40 hover:bg-white/10"
        >
          Instagram
        </a>
      </div>
    </div>
  );

  const company = (
    <nav aria-label="Company">
      <h3 className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
        Company
      </h3>
      <ul className="mt-3 space-y-2 text-sm">
        {companyLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-blue-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <h3 className="mt-8 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
        More services
      </h3>
      <ul className="mt-3 space-y-2 text-sm">
        {otherServiceLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-blue-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <footer
      className="w-full border-t border-line bg-slate-950 text-slate-300"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Company information
      </h2>

      <FooterColumns
        brand={brand}
        company={company}
        serviceLinks={serviceLinks}
        marketLinks={marketLinks}
      />

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-sm">
          <p>
            © {year} {SITE_NAME}. QA and software testing for SaaS, e-commerce and agencies.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              <li>
                <Link href="/privacy" className="hover:text-blue-300">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-300">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-blue-300">
                  Cookies
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
