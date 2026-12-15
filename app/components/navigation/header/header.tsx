"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  BrainCircuit,
  Kanban,
  Code2,
  Sparkles,
  BookOpen,
  Blocks,
  Newspaper,
  PieChart,
  Users,
  Mail,
  Calculator,
  Menu,
  X,
} from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Logo } from "@/components/brand/Logo";
import { SIGNUP_URL } from "@/components/brand/ui";
import { ModeToggle } from "@/components/mode-toggle";
import { cn } from "@/lib/utils";

const LOGIN_URL = "https://app.walnutai.ai/login";

const PRODUCTS = [
  {
    title: "Autopilot",
    href: "/products/autopilot",
    desc: "Autonomous AI agents that execute, triage and self-heal tests.",
    icon: Bot,
  },
  {
    title: "Ask WalnutAI",
    href: "/products/intelligence-hub",
    desc: "Turn documents, designs and code into structured requirements.",
    icon: BrainCircuit,
  },
  {
    title: "Jira & Azure",
    href: "/products/jira-and-azure",
    desc: "Bi-directional story-to-test sync with your tracker.",
    icon: Kanban,
  },
  {
    title: "VS Code",
    href: "/products/vs-code",
    desc: "Plan and launch agents without leaving the editor.",
    icon: Code2,
  },
];

const RESOURCES = [
  { title: "Blog", href: "/blog", desc: "News, guides and deep dives.", icon: Newspaper },
  { title: "Changelog", href: "/changelog", desc: "See what's new and improved.", icon: Sparkles },
  { title: "Docs", href: "https://docs.walnutai.ai/", desc: "Guides and API reference.", icon: BookOpen },
  { title: "Integrations", href: "/integrations", desc: "Connect the tools you already use.", icon: Blocks },
  { title: "Reports", href: "/reports", desc: "Industry analysis and research.", icon: PieChart },
  { title: "Tools & Calculators", href: "/tools", desc: "ROI, risk and velocity calculators.", icon: Calculator },
  { title: "Community", href: "https://discord.com/invite/qCZ542wkqX", desc: "Connect with other builders.", icon: Users },
  { title: "Contact Us", href: "/contact", desc: "Get in touch with our team.", icon: Mail },
];

const RESOURCE_PATHS = ["/blog", "/changelog", "/integrations", "/reports", "/tools", "/contact"];

function isActive(pathname: string, section: "products" | "features" | "pricing" | "resources") {
  if (section === "products") return pathname.startsWith("/products");
  if (section === "features") return pathname.startsWith("/features");
  if (section === "pricing") return pathname.startsWith("/pricing");
  return RESOURCE_PATHS.some((p) => pathname.startsWith(p));
}

const navItem =
  "inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium text-body transition-colors hover:text-ink hover:bg-canvas";
const navActive = "bg-brand-soft text-brand hover:bg-brand-soft hover:text-brand";

export function Header() {
  const pathname = usePathname() || "/";
  // The menu is "open for a given path", so navigating anywhere closes it automatically.
  const [openOn, setOpenOn] = React.useState<string | null>(null);
  const isOpen = openOn === pathname;
  const setIsOpen = (fn: (open: boolean) => boolean) =>
    setOpenOn(fn(isOpen) ? pathname : null);

  return (
    <header className="sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
      <div className="mx-auto flex h-[60px] max-w-[1160px] items-center justify-between rounded-2xl border border-line bg-surface/95 px-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.12)] backdrop-blur supports-[backdrop-filter]:bg-surface/85 sm:px-5">
        <Logo />

        {/* Desktop nav */}
        <NavigationMenu align="center" className="hidden lg:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  navItem,
                  "bg-transparent data-[popup-open]:bg-canvas",
                  isActive(pathname, "products") && navActive,
                )}
              >
                Products
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[560px] grid-cols-2 gap-1 p-3">
                  {PRODUCTS.map((item) => (
                    <DropdownLink key={item.title} {...item} />
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                className={cn(navItem, isActive(pathname, "features") && navActive)}
                render={<Link href="/features" />}
              >
                Features
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                className={cn(navItem, isActive(pathname, "pricing") && navActive)}
                render={<Link href="/pricing" />}
              >
                Pricing
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  navItem,
                  "bg-transparent data-[popup-open]:bg-canvas",
                  isActive(pathname, "resources") && navActive,
                )}
              >
                Resources
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[600px] grid-cols-2 gap-1 p-3">
                  {RESOURCES.map((item) => (
                    <DropdownLink key={item.title} {...item} />
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <ModeToggle />
          <Link
            href={LOGIN_URL}
            className="px-3 py-2 text-[14px] font-semibold text-ink transition-opacity hover:opacity-75"
          >
            Sign in
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-brand px-3.5 py-[7px] text-[14px] font-semibold text-brand transition-colors hover:bg-brand-soft"
          >
            Book a demo
          </Link>
          <Link
            href={SIGNUP_URL}
            className="rounded-lg bg-brand px-3.5 py-2 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-brand-hover"
          >
            Start free trial
          </Link>
        </div>

        {/* Mobile toggles */}
        <div className="flex items-center gap-1 lg:hidden">
          <ModeToggle />
          <button
            className="-mr-1 rounded-lg p-2 text-ink"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="mx-auto mt-2 max-h-[calc(100dvh-90px)] max-w-[1160px] overflow-y-auto rounded-2xl border border-line bg-surface p-5 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-6 text-[15px]">
            <MobileGroup title="Products" items={PRODUCTS} />
            <div className="flex flex-col gap-3">
              <Link href="/features" className="font-semibold text-ink">
                Features
              </Link>
              <Link href="/pricing" className="font-semibold text-ink">
                Pricing
              </Link>
            </div>
            <MobileGroup title="Resources" items={RESOURCES} />
            <div className="flex flex-col gap-2 border-t border-line pt-5">
              <Link
                href={SIGNUP_URL}
                className="rounded-lg bg-brand px-4 py-2.5 text-center font-semibold text-white"
              >
                Start free trial
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-brand px-4 py-2.5 text-center font-semibold text-brand"
              >
                Book a demo
              </Link>
              <Link href={LOGIN_URL} className="py-2 text-center font-semibold text-ink">
                Sign in
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function DropdownLink({
  title,
  href,
  desc,
  icon: Icon,
}: {
  title: string;
  href: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <li>
      <NavigationMenuLink
        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-canvas"
        render={<Link href={href} />}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-line bg-brand-soft text-brand">
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <span className="flex flex-col">
          <span className="text-[14px] font-semibold text-ink group-hover:text-brand">
            {title}
          </span>
          <span className="mt-0.5 text-[12.5px] leading-snug text-subtle">{desc}</span>
        </span>
      </NavigationMenuLink>
    </li>
  );
}

function MobileGroup({
  title,
  items,
}: {
  title: string;
  items: { title: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-subtle">
        {title}
      </span>
      {items.map((item) => (
        <Link key={item.title} href={item.href} className="pl-1 font-medium text-ink">
          {item.title}
        </Link>
      ))}
    </div>
  );
}
