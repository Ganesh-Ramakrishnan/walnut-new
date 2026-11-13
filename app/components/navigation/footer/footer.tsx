import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 mb-16">
        <div className="flex flex-col items-start max-w-xs">
          <Link
            href="/"
            className="font-bold text-2xl tracking-tight mb-4 flex items-center gap-2"
          >
            WalnutAI
          </Link>
          <p className="text-foreground/60 text-sm font-semibold mb-6 leading-relaxed">
            From intent to release. Built fast. Miss Nothing.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-foreground/40 hover:text-orange-500 transition-colors"
              aria-label="Twitter/X"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-foreground/40 hover:text-orange-500 transition-colors"
              aria-label="LinkedIn"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-foreground/40 hover:text-orange-500 transition-colors"
              aria-label="Discord"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.095 2.157 2.42 0 1.332-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.095 2.157 2.42 0 1.332-.946 2.418-2.157 2.418z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full">
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-sm font-semibold tracking-widest text-foreground">
              PRODUCT
            </h3>
            <Link
              href="/features"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Features
            </Link>
            <Link
              href="/products"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Products
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/integrations"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Integrations
            </Link>
            <Link
              href="/compare"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Compare
            </Link>
            <Link
              href="/changelog"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Changelog
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-sm font-semibold tracking-widest text-foreground">
              COMPANY
            </h3>
            <Link
              href="/about"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/careers"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Careers
            </Link>
            <Link
              href="/contact"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Contact
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-sm font-semibold tracking-widest text-foreground">
              RESOURCES
            </h3>
            <Link
              href="https://docs.walnutai.ai/"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Documentation
            </Link>
            <Link
              href="/community"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Community
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-sm font-semibold tracking-widest text-foreground">
              LEGAL
            </h3>
            <Link
              href="/privacy-policy"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/security"
              className="text-sm font-semibold text-foreground/60 hover:text-orange-500 transition-colors"
            >
              Security Policy
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/40">
        <p>© {new Date().getFullYear()} WalnutAI. All rights reserved.</p>
      </div>
    </footer>
  );
}
