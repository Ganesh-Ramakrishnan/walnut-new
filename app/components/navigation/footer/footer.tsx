import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white dark:bg-black border-t border-border pt-16 pb-8 text-black dark:text-white transition-colors duration-150">
      <div className="container max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="flex flex-col items-start max-w-xs">
            <Link
              href="/"
              className="font-bold text-2xl tracking-tight mb-4 flex items-center gap-2 text-black dark:text-white"
            >
              WalnutAI
            </Link>
            <p className="text-black dark:text-white text-sm font-semibold mb-6 leading-relaxed">
              From intent to release. Built fast. Miss Nothing.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full">
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-sm tracking-widest text-black dark:text-white">
                PRODUCT
              </h3>
              <Link
                href="/features"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Features
              </Link>
              <Link
                href="/products"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Products
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/integrations"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Integrations
              </Link>
              <Link
                href="/changelog"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Changelog
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-sm tracking-widest text-black dark:text-white">
                TOOLS
              </h3>
              <Link
                href="/tools"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                All Tools
              </Link>
              <Link
                href="/tools/roi"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                ROI Calculator
              </Link>
              <Link
                href="/tools/time-to-market"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Time to Market
              </Link>
              <Link
                href="/tools/maintenance"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Maintenance Estimator
              </Link>
              <Link
                href="/tools/risk-loss"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Risk Loss Calculator
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-sm tracking-widest text-black dark:text-white">
                RESOURCES
              </h3>
              <Link
                href="/blog"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/sitemap"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Sitemap
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-sm tracking-widest text-black dark:text-white">
                LEGAL
              </h3>
              <Link
                href="/privacy"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Terms and Conditions
              </Link>
              <Link
                href="/security"
                className="text-sm font-semibold text-black dark:text-white hover:text-orange-500 transition-colors"
              >
                Security Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-black dark:text-white">
          <p>
            &copy; {new Date().getFullYear()} WalnutAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
