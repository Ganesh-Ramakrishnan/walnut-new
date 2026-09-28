"use client";
import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Workflow,
  Bot,
  BrainCircuit,
  Kanban,
  Code2,
  Sparkles,
  BookOpen,
  Blocks,
  Newspaper,
  PieChart,
  Calendar,
  Users,
  Mail,
} from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { GROUPS } from "@/app/features/page";

const FEATURE_HREFS: Record<string, string> = {
  "Intelligence Hub": "/features/intelligence-hub",
  "Code-to-Story": "/features/code-to-story",
  "Jira & Azure import": "/features/jira-azure-import",
  "Figma import": "/features/figma-import",
  "Cloud Agent": "/features/cloud-agent",
  "Auto-fix from Workboard": "/features/auto-fix-defects",
  "VS Code AI extension": "/features/vscode-extension",
  "External MCP integration": "/features/mcp-integration",
  "AI test case generation": "/features/ai-test-case-generation",
  "Smart test recording": "/features/smart-test-recording",
  "Traceability matrix": "/features/requirement-traceability-matrix",
  "Execution & reporting": "/features/test-execution-reporting",
  "Gap Analysis": "/features/ai-gap-analysis",
  "Analytics & LLM Insights": "/features/analytics-llm-insights",
  "Multi-Model Config": "/features/multi-model-ai",
  "Access & Audit Logs": "/features/rbac-audit-logs",
};

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4 sm:px-8 max-w-7xl mx-auto relative">
        <div className="flex items-center gap-6 md:gap-8">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-semibold text-lg">WalnutAI</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center">
          <NavigationMenu align="center">
            <NavigationMenuList className="gap-1 text-sm font-medium">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9 px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground data-[state=open]:bg-muted/50 data-[state=open]:text-foreground bg-transparent hover:bg-muted/50 transition-colors rounded-md">
                  Products
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-6 p-6 md:w-[600px] md:grid-cols-2 lg:w-[900px] xl:w-[1280px] xl:max-w-7xl lg:grid-cols-4">
                    <li>
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/products/autopilot"
                            className="group flex flex-col gap-3 outline-none"
                          />
                        }
                      >
                        <div className="aspect-[1.6] w-full rounded-[10px] bg-orange-500 p-4 relative overflow-hidden flex items-center justify-center">
                          <div
                            className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                "radial-gradient(circle at 100% 0%, white 0%, transparent 50%), radial-gradient(circle at 0% 100%, white 0%, transparent 50%)",
                              mixBlendMode: "overlay",
                            }}
                          ></div>
                          <svg
                            className="absolute inset-0 w-full h-full opacity-30"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                          >
                            <path
                              d="M0,100 Q50,50 100,0 M0,90 Q50,45 100,-10 M0,80 Q50,40 100,-20 M0,110 Q50,55 100,10 M0,70 Q50,35 100,-30 M0,120 Q50,65 100,20"
                              stroke="white"
                              strokeWidth="1"
                              fill="none"
                            />
                          </svg>
                          <div className="bg-background/95 border border-white/20 dark:border-white/10 backdrop-blur-md rounded-[12px] w-16 h-16 shadow-xl relative z-10 flex items-center justify-center">
                            <Bot className="text-orange-500 w-8 h-8 drop-shadow-md" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5 mt-1">
                          <p className="text-[14px] font-semibold text-foreground leading-[1.3]">
                            Autopilot
                          </p>
                          <p className="line-clamp-2 text-[12px] leading-snug text-muted-foreground">
                            Autonomous AI agents for your codebase.
                          </p>
                          <span className="text-[13px] font-medium text-muted-foreground flex items-center gap-1 mt-1 group-hover:text-orange-500 transition-colors">
                            Explore Autopilot <ChevronRight size={14} />
                          </span>
                        </div>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/products/intelligence-hub"
                            className="group flex flex-col gap-3 outline-none"
                          />
                        }
                      >
                        <div className="aspect-[1.6] w-full rounded-[10px] bg-blue-600 p-4 relative overflow-hidden flex items-center justify-center">
                          <div
                            className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                "radial-gradient(circle at 100% 0%, white 0%, transparent 50%), radial-gradient(circle at 0% 100%, white 0%, transparent 50%)",
                              mixBlendMode: "overlay",
                            }}
                          ></div>
                          <svg
                            className="absolute inset-0 w-full h-full opacity-30"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                          >
                            <path
                              d="M0,100 Q50,50 100,0 M0,90 Q50,45 100,-10 M0,80 Q50,40 100,-20 M0,110 Q50,55 100,10 M0,70 Q50,35 100,-30 M0,120 Q50,65 100,20"
                              stroke="white"
                              strokeWidth="1"
                              fill="none"
                            />
                          </svg>
                          <div className="bg-background/95 border border-white/20 dark:border-white/10 backdrop-blur-md rounded-[12px] w-16 h-16 shadow-xl relative z-10 flex items-center justify-center">
                            <BrainCircuit className="text-blue-600 w-8 h-8 drop-shadow-md" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5 mt-1">
                          <p className="text-[14px] font-semibold text-foreground leading-[1.3]">
                            Intelligence Hub
                          </p>
                          <p className="line-clamp-2 text-[12px] leading-snug text-muted-foreground">
                            Centralized AI knowledge base.
                          </p>
                          <span className="text-[13px] font-medium text-muted-foreground flex items-center gap-1 mt-1 group-hover:text-blue-600 transition-colors">
                            Explore Hub <ChevronRight size={14} />
                          </span>
                        </div>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/products/jira-and-azure"
                            className="group flex flex-col gap-3 outline-none"
                          />
                        }
                      >
                        <div className="aspect-[1.6] w-full rounded-[10px] bg-green-600 p-4 relative overflow-hidden flex items-center justify-center">
                          <div
                            className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                "radial-gradient(circle at 100% 0%, white 0%, transparent 50%), radial-gradient(circle at 0% 100%, white 0%, transparent 50%)",
                              mixBlendMode: "overlay",
                            }}
                          ></div>
                          <svg
                            className="absolute inset-0 w-full h-full opacity-30"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                          >
                            <path
                              d="M0,100 Q50,50 100,0 M0,90 Q50,45 100,-10 M0,80 Q50,40 100,-20 M0,110 Q50,55 100,10 M0,70 Q50,35 100,-30 M0,120 Q50,65 100,20"
                              stroke="white"
                              strokeWidth="1"
                              fill="none"
                            />
                          </svg>
                          <div className="bg-background/95 border border-white/20 dark:border-white/10 backdrop-blur-md rounded-[12px] w-16 h-16 shadow-xl relative z-10 flex items-center justify-center">
                            <Kanban className="text-green-600 w-8 h-8 drop-shadow-md" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5 mt-1">
                          <p className="text-[14px] font-semibold text-foreground leading-[1.3]">
                            Jira & Azure
                          </p>
                          <p className="line-clamp-2 text-[12px] leading-snug text-muted-foreground">
                            Seamless project management integration.
                          </p>
                          <span className="text-[13px] font-medium text-muted-foreground flex items-center gap-1 mt-1 group-hover:text-green-600 transition-colors">
                            View Integration <ChevronRight size={14} />
                          </span>
                        </div>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/products/vs-code"
                            className="group flex flex-col gap-3 outline-none"
                          />
                        }
                      >
                        <div className="aspect-[1.6] w-full rounded-[10px] bg-purple-600 p-4 relative overflow-hidden flex items-center justify-center">
                          <div
                            className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                "radial-gradient(circle at 100% 0%, white 0%, transparent 50%), radial-gradient(circle at 0% 100%, white 0%, transparent 50%)",
                              mixBlendMode: "overlay",
                            }}
                          ></div>
                          <svg
                            className="absolute inset-0 w-full h-full opacity-30"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                          >
                            <path
                              d="M0,100 Q50,50 100,0 M0,90 Q50,45 100,-10 M0,80 Q50,40 100,-20 M0,110 Q50,55 100,10 M0,70 Q50,35 100,-30 M0,120 Q50,65 100,20"
                              stroke="white"
                              strokeWidth="1"
                              fill="none"
                            />
                          </svg>
                          <div className="bg-background/95 border border-white/20 dark:border-white/10 backdrop-blur-md rounded-[12px] w-16 h-16 shadow-xl relative z-10 flex items-center justify-center">
                            <Code2 className="text-purple-600 w-8 h-8 drop-shadow-md" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5 mt-1">
                          <p className="text-[14px] font-semibold text-foreground leading-[1.3]">
                            VS Code
                          </p>
                          <p className="line-clamp-2 text-[12px] leading-snug text-muted-foreground">
                            IDE extension for developer workflows.
                          </p>
                          <span className="text-[13px] font-medium text-muted-foreground flex items-center gap-1 mt-1 group-hover:text-purple-600 transition-colors">
                            Get Extension <ChevronRight size={14} />
                          </span>
                        </div>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9 px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground data-[state=open]:bg-muted/50 data-[state=open]:text-foreground bg-transparent hover:bg-muted/50 transition-colors rounded-md">
                  Features
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-6 p-6 md:w-[600px] md:grid-cols-2 lg:w-[900px] xl:w-[1280px] xl:max-w-7xl lg:grid-cols-4">
                    {Object.values(GROUPS).map((group) => (
                      <li key={group.name} className="flex flex-col gap-2">
                        <h4 className="font-medium text-sm text-muted-foreground mb-2 px-2">
                          {group.name}
                        </h4>
                        <ul className="flex flex-col space-y-1">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <li key={item.title}>
                                <NavigationMenuLink
                                  className="group flex items-start gap-3 rounded-md p-2 hover:bg-muted transition-colors"
                                  render={
                                    <Link
                                      href={
                                        FEATURE_HREFS[item.title] ||
                                        `/features#${item.title.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`
                                      }
                                    />
                                  }
                                >
                                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-background border border-border mt-0.5 shadow-sm">
                                    <Icon
                                      size={16}
                                      style={{ color: group.ink }}
                                    />
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-[13px] font-medium leading-none mb-1.5 text-foreground">
                                      {item.title}
                                    </span>
                                    <span className="text-[11px] text-muted-foreground line-clamp-2 leading-snug">
                                      {item.desc}
                                    </span>
                                  </div>
                                </NavigationMenuLink>
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    ))}

                    <li className="flex flex-col gap-2 relative lg:pl-6 lg:border-l lg:border-border/50">
                      <h4 className="font-medium text-sm text-muted-foreground mb-2 px-2">
                        Featured reading
                      </h4>
                      <div className="flex flex-col mt-1 px-2">
                        <NavigationMenuLink
                          render={
                            <Link
                              href="/blog/ci-cd-integrations"
                              className="group flex flex-col gap-3 outline-none"
                            />
                          }
                        >
                          <div className="aspect-[1.6] w-full rounded-[10px] bg-[#F05A28] p-4 relative overflow-hidden flex items-center justify-center">
                            {/* Decorative background rays */}
                            <div
                              className="absolute inset-0 opacity-20"
                              style={{
                                backgroundImage:
                                  "radial-gradient(circle at 100% 0%, white 0%, transparent 50%), radial-gradient(circle at 0% 100%, white 0%, transparent 50%)",
                                mixBlendMode: "overlay",
                              }}
                            ></div>
                            <svg
                              className="absolute inset-0 w-full h-full opacity-30"
                              viewBox="0 0 100 100"
                              preserveAspectRatio="none"
                            >
                              <path
                                d="M0,100 Q50,50 100,0 M0,90 Q50,45 100,-10 M0,80 Q50,40 100,-20 M0,110 Q50,55 100,10 M0,70 Q50,35 100,-30 M0,120 Q50,65 100,20"
                                stroke="white"
                                strokeWidth="1"
                                fill="none"
                              />
                            </svg>
                            {/* Icon Box */}
                            <div className="bg-background/95 border border-white/20 dark:border-white/10 backdrop-blur-md rounded-[12px] w-16 h-16 shadow-xl relative z-10 flex items-center justify-center">
                              <Workflow className="text-[#F05A28] w-8 h-8 drop-shadow-md" />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1.5 mt-1">
                            <p className="text-[14px] font-semibold text-foreground leading-[1.3]">
                              Why CI/CD Integrations Is the Part Nobody Talks
                              About
                            </p>
                            <span className="text-[13px] font-medium text-muted-foreground flex items-center gap-1 mt-1 group-hover:text-[#F05A28] transition-colors">
                              Read story <ChevronRight size={14} />
                            </span>
                          </div>
                        </NavigationMenuLink>
                      </div>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-9 px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground data-[state=open]:bg-muted/50 data-[state=open]:text-foreground bg-transparent hover:bg-muted/50 transition-colors rounded-md">
                  Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-6 p-6 md:w-[600px] md:grid-cols-2 lg:w-[900px] xl:w-[1280px] xl:max-w-7xl lg:grid-cols-4">
                    {[
                      {
                        title: "Changelog",
                        href: "/changelog",
                        desc: "See what's new and improved.",
                        icon: Sparkles,
                        color: "text-amber-500",
                        bg: "bg-amber-500/10 dark:bg-amber-500/20",
                      },
                      {
                        title: "Docs",
                        href: "/docs",
                        desc: "Explore our guides and API reference.",
                        icon: BookOpen,
                        color: "text-blue-500",
                        bg: "bg-blue-500/10 dark:bg-blue-500/20",
                      },
                      {
                        title: "Integrations",
                        href: "/integrations",
                        desc: "Connect with your favorite tools.",
                        icon: Blocks,
                        color: "text-pink-500",
                        bg: "bg-pink-500/10 dark:bg-pink-500/20",
                      },
                      {
                        title: "Blog",
                        href: "/blog",
                        desc: "Read our latest news and articles.",
                        icon: Newspaper,
                        color: "text-green-500",
                        bg: "bg-green-500/10 dark:bg-green-500/20",
                      },
                      {
                        title: "Reports",
                        href: "/reports",
                        desc: "Deep dives and industry analysis.",
                        icon: PieChart,
                        color: "text-purple-500",
                        bg: "bg-purple-500/10 dark:bg-purple-500/20",
                      },
                      {
                        title: "Events",
                        href: "/events",
                        desc: "Join our webinars and meetups.",
                        icon: Calendar,
                        color: "text-red-500",
                        bg: "bg-red-500/10 dark:bg-red-500/20",
                      },
                      {
                        title: "Community",
                        href: "/community",
                        desc: "Connect with other developers.",
                        icon: Users,
                        color: "text-indigo-500",
                        bg: "bg-indigo-500/10 dark:bg-indigo-500/20",
                      },
                      {
                        title: "Contact Us",
                        href: "/contact",
                        desc: "Get in touch with our team.",
                        icon: Mail,
                        color: "text-teal-500",
                        bg: "bg-teal-500/10 dark:bg-teal-500/20",
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.title}>
                          <NavigationMenuLink
                            render={
                              <Link
                                href={item.href}
                                className="group flex items-start gap-4 select-none rounded-md p-4 no-underline outline-none transition-colors hover:bg-muted focus:bg-muted text-foreground/70"
                              />
                            }
                          >
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border/50 shadow-sm ${item.bg}`}
                            >
                              <Icon size={20} className={item.color} />
                            </div>
                            <div className="flex flex-col mt-0.5">
                              <div className="text-[14px] font-medium leading-none text-foreground mb-1.5">
                                {item.title}
                              </div>
                              <p className="line-clamp-2 text-[12px] leading-snug text-muted-foreground">
                                {item.desc}
                              </p>
                            </div>
                          </NavigationMenuLink>
                        </li>
                      );
                    })}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  className="inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 transition-colors"
                  render={<Link href="/pricing" />}
                >
                  Pricing
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <nav className="flex items-center space-x-2">
            <ModeToggle />
            <div className="w-px h-4 bg-border mx-1"></div>
            <Link
              href="/login"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors px-4 py-2"
            >
              Sign in
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium bg-foreground text-background hover:bg-foreground/90 transition-colors px-4 py-2 rounded-md"
            >
              Contact sales
            </Link>
          </nav>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ModeToggle />
          {/* Mobile Toggle Button */}
          <button
            className="md:hidden p-2 -mr-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-background absolute top-14 left-0 w-full h-[calc(100vh-3.5rem)] overflow-y-auto">
          <nav className="container flex flex-col px-4 py-6 space-y-6 text-sm font-medium">
            <div className="flex flex-col space-y-3">
              <h4 className="font-semibold text-foreground">Products</h4>
              <Link
                href="/products/autopilot"
                onClick={() => setIsOpen(false)}
                className="pl-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                Autopilot
              </Link>
              <Link
                href="/products/intelligence-hub"
                onClick={() => setIsOpen(false)}
                className="pl-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                Intelligence Hub
              </Link>
              <Link
                href="/products/jira-and-azure"
                onClick={() => setIsOpen(false)}
                className="pl-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                Jira & Azure
              </Link>
              <Link
                href="/products/vs-code"
                onClick={() => setIsOpen(false)}
                className="pl-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                VS Code
              </Link>
            </div>

            <div className="flex flex-col space-y-4">
              <h4 className="font-semibold text-foreground">Features</h4>
              {Object.values(GROUPS).map((group) => (
                <div key={group.name} className="flex flex-col space-y-3 pl-4">
                  <h5 className="font-medium text-foreground">{group.name}</h5>
                  {group.items.map((item) => (
                    <Link
                      key={item.title}
                      href={
                        FEATURE_HREFS[item.title] ||
                        `/features#${item.title.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`
                      }
                      onClick={() => setIsOpen(false)}
                      className="pl-4 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              ))}
            </div>

            <div className="flex flex-col space-y-3">
              <h4 className="font-semibold text-foreground">Resources</h4>
              {[
                { title: "Changelog", href: "/changelog" },
                { title: "Docs", href: "/docs" },
                { title: "Integrations", href: "/integrations" },
                { title: "Blog", href: "/blog" },
                { title: "Reports", href: "/reports" },
                { title: "Events", href: "/events" },
                { title: "Community", href: "/community" },
                { title: "Contact Us", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="pl-4 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.title}
                </Link>
              ))}
            </div>

            <div className="flex flex-col space-y-3">
              <Link
                href="/pricing"
                onClick={() => setIsOpen(false)}
                className="font-semibold text-foreground hover:text-foreground/80 transition-colors"
              >
                Pricing
              </Link>
            </div>

            <div className="w-full pt-6 border-t flex flex-col gap-3">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center text-foreground hover:text-foreground/80 transition-colors py-2 font-medium"
              >
                Sign in
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full block bg-foreground text-background hover:bg-foreground/90 transition-colors px-4 py-2 rounded-md font-semibold text-center"
              >
                Contact sales
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
