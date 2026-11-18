"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Sparkles,
  Zap,
  ArrowRight,
  Calendar,
  Star,
  ChevronRight,
  History,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type BadgeType = "NEW" | "IMPROVED" | "FIXED";

interface UpdateItem {
  id: string;
  date: string;
  month: string;
  year: string;
  badge: BadgeType;
  title?: string;
  sections: {
    heading: string;
    items: (string | { subtitle: string; details: string[] })[];
  }[];
}

const CHANGELOG_DATA: UpdateItem[] = [
  {
    id: "september-29-2026",
    date: "September 29, 2026",
    month: "September",
    year: "2026",
    badge: "NEW",
    title: "September 29 Release",
    sections: [
      {
        heading: "New Features",
        items: [
          {
            subtitle: "1. Enhanced Smart Recording Experience",
            details: [
              "Smart Recording controls are now easily accessible from the bottom recording bar for quicker access to recording options and settings.",
              "Click the Web option to select the required test type before starting a Smart Recording session. Click the Settings option to access additional settings, including Browser, URL, Live Screen, and Reuse Session.",
              "Click AI Recording to view and switch between the available recording modes based on your testing requirements.",
            ],
          },
          {
            subtitle: "2. SAP Automation Support",
            details: [
              "WalnutAI now supports SAP automation, allowing users to create SAP test scenarios.",
              "Users can use Smart Recording to automate SAP test scenarios and create corresponding automated test steps.",
            ],
          },
          {
            subtitle: "3. Intelligent Custom Method Generation",
            details: [
              "When a predefined action is not available, Smart Recording can intelligently generate a custom method to perform the required action.",
              "Generated custom methods can be used to perform actions that are not available as predefined actions.",
            ],
          },
        ],
      },
      {
        heading: "Enhancements",
        items: [
          {
            subtitle: "1. Improved User Story Generation",
            details: [
              "The Intelligence Hub has been enhanced to improve the quality and accuracy of user stories generated from uploaded documents.",
            ],
          },
          {
            subtitle: "2. Analytics UI Improvements",
            details: [
              "UI improvements have been implemented on the Analytics page for a smoother and more consistent experience.",
            ],
          },
          {
            subtitle: "3. Improved Project Context",
            details: [
              "Project context handling has been enhanced to provide more relevant and consistent results across project-related workflows.",
            ],
          },
          {
            subtitle: "4. API Tooltips",
            details: [
              "Tooltips have been added to API-related options to provide additional context and make the available functionality easier to understand.",
            ],
          },
          {
            subtitle: "5. Reduced Agent Size and Installation Time",
            details: [
              "The agent size has been reduced, resulting in faster installation and a more efficient setup experience.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "september-16-2026",
    date: "September 16, 2026",
    month: "September",
    year: "2026",
    badge: "NEW",
    title: "September 16 Release",
    sections: [
      {
        heading: "New Features",
        items: [
          {
            subtitle: "iOS Support for Smart Recording",
            details: [
              "Create and initiate Smart Recording sessions on supported iOS devices, and use the History button to start multiple sessions, review previous sessions, and continue refining your automation workflow.",
              "Use Debug Mode to validate generated iOS automation steps before saving. Edit or refine steps by modifying objects, adding new steps or nested test cases, or skipping and deleting unnecessary steps.",
              "Use Write with AI during debugging or step refinement to generate test data for your iOS test cases based on your requirements.",
            ],
          },
          {
            subtitle: "Intelligence Hub Enhancements",
            details: [
              "Attach and use multiple sources, such as requirement documents and codebases, in a single Intelligence Hub run, with instructions driving the workflow while Stories / Test Cases serves as the default toggle.",
              "Ask questions about documents without generating user stories or test cases, compare documents with codebases to identify coverage gaps, and analyze user story coverage across modules.",
              "Save generated Code Documentation to Artifacts or download it as a PDF, while bulk edits across user stories are processed in the background for improved efficiency.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "august-26-2026",
    date: "August 26, 2026",
    month: "August",
    year: "2026",
    badge: "NEW",
    title: "August 26 Release",
    sections: [
      {
        heading: "New Features",
        items: [
          {
            subtitle: "Debug Mode for Smart Recording",
            details: [
              "You can now debug the steps generated using Smart Recording before saving the test case.",
              "Use Debug Mode to execute and validate the steps, identify issues, and make necessary corrections.",
              "Verify that the Smart Recording test flow works as expected before saving the test case.",
            ],
          },
          {
            subtitle: "Edit Generated Steps Before Saving",
            details: [
              "You can now edit AI-generated automation steps directly before saving the test case.",
              "Add or modify objects, create new steps, and add nested test cases.",
              "Skip or delete steps that are not required and refine the Smart Recording test flow based on your requirements.",
            ],
          },
          {
            subtitle: "Multi-Session Support for Smart Recording",
            details: [
              "Smart Recording now supports initiating multiple recording sessions within the same workflow.",
              "All sessions and their corresponding activity are captured and available under the History tab.",
              "Review previous Smart Recording sessions and track or continue refining your automation workflow.",
            ],
          },
          {
            subtitle: "Generate Test Data with Write with AI",
            details: [
              "Use Write with AI while debugging or refining a Smart Recording test case to generate test data based on your requirements.",
              "Generate multiple datasets to support data-driven test scenarios.",
              "Use the generated datasets during Smart Recording debugging and validation, reducing the effort required to prepare test data manually.",
            ],
          },
          {
            subtitle: "Organize Test Cases with Modules and Sub-Modules",
            details: [
              "Organize test cases in Test Management using modules and sub-modules based on features, functionalities, or application areas.",
              "Group related test cases under the appropriate modules and sub-modules for easier navigation and management.",
              "Maintain a structured test repository that makes it easier to locate and manage test cases.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "july-19-2026",
    date: "July 19, 2026",
    month: "July",
    year: "2026",
    badge: "NEW",
    title: "July 19 Release",
    sections: [
      {
        heading: "New Features",
        items: [
          {
            subtitle: "Scheduler for Test Cases & Suite (Beta)",
            details: [
              "Schedule automated execution for both individual test cases and entire test suites.",
              "Configure executions to run at predefined dates and times, eliminating the need for manual intervention on recurring runs.",
            ],
          },
          {
            subtitle: "Cloud Execution (Beta)",
            details: [
              "Execute test cases and test suites directly on the cloud, without keeping your local machine online.",
              "Enable faster, more scalable execution and support remote teams working across locations.",
            ],
          },
          {
            subtitle: "Agent Registration",
            details: [
              "Agents are now automatically registered upon download, simplifying setup and improving execution reliability.",
            ],
          },
          {
            subtitle: "Manual Suite Execution",
            details: [
              "Execute complete test suites manually whenever required, with improved visibility throughout the run.",
              "Gain greater flexibility for validation and regression testing outside of automated triggers.",
            ],
          },
          {
            subtitle: "Multi-Browser Suite Execution",
            details: [
              "Run test cases in the same test suite across multiple browsers, including Chrome, Firefox, Edge, and WebKit.",
              "Perform comprehensive cross-browser validation and compatibility testing in a single execution.",
            ],
          },
          {
            subtitle: "Test Case & Defect Linking",
            details: [
              "Link test cases with defects to improve traceability across the testing lifecycle.",
              "Link existing defects directly to failed execution steps from the execution report for faster issue tracking.",
            ],
          },
          {
            subtitle: "User Story & Defect Linking",
            details: [
              "Link defects directly from user stories to improve end-to-end traceability between requirements and issues.",
            ],
          },
          {
            subtitle: "Test Case Health (Beta)",
            details: [
              "Instantly identify whether a test case is stable or flaky with AI-powered health insights.",
              "View root causes, failure reasons, and maintenance recommendations to improve test reliability.",
            ],
          },
          {
            subtitle: "API Collection Import (Beta)",
            details: [
              "Import Postman API collections directly into WalnutAI.",
              "Reuse existing API collections to accelerate test creation and execution.",
            ],
          },
          {
            subtitle: "Recycle Bin (Beta)",
            details: [
              "Deleted test cases and action items are now moved to the Recycle Bin instead of being permanently removed.",
              "Restore deleted items within 30 days to prevent accidental data loss and recover work whenever needed.",
            ],
          },
        ],
      },
      {
        heading: "Enhancements",
        items: [
          {
            subtitle: "Performance Improvements",
            details: [
              "Improved overall platform performance, stability, and responsiveness with faster loading across key workflows.",
            ],
          },
          {
            subtitle: "Network Logs",
            details: [
              "Added Network Logs to Test Execution Reports for easier API request analysis and faster debugging.",
            ],
          },
          {
            subtitle: "Expanded AI Model Support",
            details: [
              "Added support for additional AI providers during Project Setup, including Moonshot (Kimi), Qwen, DeepSeek, GLM, Ollama, OpenRouter, Together AI, Groq, and Fireworks AI.",
            ],
          },
          {
            subtitle: "Enhanced Analytics",
            details: [
              "Introduced detailed AI usage analytics, including token consumption, LLM calls, cost insights, and LLM Audit Logs.",
            ],
          },
          {
            subtitle: "Validation Actions",
            details: [
              "Added new web automation validation actions to improve test coverage and automation flexibility.",
            ],
          },
          {
            subtitle: "Project Context & Cloud Dev Agent",
            details: [
              "Enhanced project context handling and Cloud Dev Agent performance for faster, more accurate AI processing.",
            ],
          },
          {
            subtitle: "Figma to Story & Test Case Generation",
            details: [
              "Improved AI-powered generation of user stories and test cases from Figma designs with better requirement extraction.",
            ],
          },
          {
            subtitle: "Standardised IDs",
            details: [
              "Standardised IDs across test cases, user stories, defects, and other artifacts for easier tracking and traceability.",
            ],
          },
          {
            subtitle: "Gap Analysis Phase 3",
            details: [
              "Gap Analysis now generates compliance reports during Phase 3 of the analysis, identifying code that does not comply with selected frameworks, including HIPAA Security Rule, GDPR, FDA 21 CFR Part 11, and HITRUST CSF.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "june-1-2026",
    date: "June 1, 2026",
    month: "June",
    year: "2026",
    badge: "IMPROVED",
    title: "June 1 Release",
    sections: [
      {
        heading: "Smart Recording - New Features",
        items: [
          "You can now assign manual test cases to a smart recording session for better traceability",
          "Files can be attached directly within smart recording prompts to provide additional context",
          "Smart recording now supports all four browsers - Chrome, Firefox, Edge, and WebKit",
          "Existing test cases can be edited and extended with additional steps without starting a new recording session",
        ],
      },
      {
        heading: "Debugging & Execution",
        items: [
          "Step-by-step debug mode is now available, allowing you to pause and inspect each step individually",
          "Multi-browser execution is now supported in both Debug Mode and Chat with Buddy",
        ],
      },
      {
        heading: "Test Data",
        items: [
          "Environments for test data can now be created and managed directly from admin settings",
          "You can now insert rows and write test data using AI, reducing manual effort in test data preparation",
          "Test data import has been improved with faster performance, better error handling, and wider format support",
          "Test case history now provides a richer view with improved change tracking and audit trail",
        ],
      },
      {
        heading: "Android Improvements",
        items: [
          "AI recording and manual recording on Android are more stable with better element recognition",
        ],
      },
      {
        heading: "Suites",
        items: [
          "Failed test cases can be re-executed directly from the report view without going back to the suite",
          "Execution summary can be downloaded from the report screen",
          "Auto re-execute for failed test cases is now available as a setting within suite configuration",
        ],
      },
      {
        heading: "Project Context",
        items: [
          "Project context can be set at the workspace level and applies consistently across all modules",
          "Project context is now shared across Code, Story, Test Case, Gap Analysis, and VS Code, enabling consistent AI-powered insights throughout your workflow",
        ],
      },
      {
        heading: "Cloud Agents",
        items: [
          "You can now create a cloud agent that autonomously handles development tasks on your behalf, enabling end-to-end automation without manual intervention",
        ],
      },
    ],
  },
  {
    id: "may-8-2026",
    date: "May 8, 2026",
    month: "May",
    year: "2026",
    badge: "NEW",
    title: "May 8 Release",
    sections: [
      {
        heading: "Smart Recording - Manual Mode",
        items: [
          "You can now record workflows manually inside the Intelligence Hub.",
          "Paste any URL and start recording your workflow step-by-step",
          "Test steps are automatically generated as you perform actions",
          "Captures complete XPath attributes, validations, and interactions",
          "Enable Reuse Session to persist cookies and avoid repeated logins",
        ],
      },
      {
        heading: "Test Case Execution - Reuse Session",
        items: [
          "Speed up executions with session persistence across runs.",
          "Toggle Reuse Session during execution",
          "Automatically retains cookies across runs",
          "Eliminates repetitive steps like login and setup",
          "Improves execution speed and overall efficiency",
        ],
      },
      {
        heading: "Environment Management",
        items: [
          "Create and manage multiple test environments with ease.",
          "Create environments directly from Admin Settings",
          "Configure environment-specific values independently",
          "Maintain consistency across different testing setups",
        ],
      },
      {
        heading: "Test Data Generation",
        items: [
          "Generate structured test data instantly using AI.",
          "Right-click inside Test Data to open the prompt",
          "Describe the type of data you need",
          "Get structured, ready-to-use data instantly",
        ],
      },
      {
        heading: "Android & LambdaTest Support - Debug Mode",
        items: [
          {
            subtitle: "Device Selection",
            details: [
              "Android device picker now appears before debug sessions start",
              "Choose from local devices (ADB) or LambdaTest cloud devices",
            ],
          },
          {
            subtitle: "Smart Device Detection",
            details: [
              "Automatically detects whether the test uses local devices or LambdaTest",
              "Displays only relevant devices based on configuration",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "april-23-2026",
    date: "April 23, 2026",
    month: "April",
    year: "2026",
    badge: "NEW",
    title: "April 23 Release",
    sections: [
      {
        heading: "Release Notes",
        items: [
          {
            subtitle: "Test Case Generation from Documents",
            details: [
              "You can now generate test cases directly by uploading documents",
              "Supports multiple formats including XLSX, PDF, BRD, and FRD",
              "Eliminates manual effort in converting requirements into test cases",
              "Helps teams move faster from documentation to testing",
            ],
          },
          {
            subtitle: "Auto-Heal Control for Web Tests",
            details: [
              "You can now enable or disable Auto-Heal before executing web tests",
              "A new toggle is available in the execution pop-up",
              "ON (default): Automatically detects and adapts to UI changes (e.g., moved or updated elements) to keep tests running without interruption",
              "OFF: Tests fail immediately if elements are not found, useful for detecting intentional UI changes",
              "Improved error messaging when Auto-Heal is OFF explains failures clearly",
            ],
          },
          {
            subtitle: "Android Testing Support",
            details: [
              "WalnutAI now supports Android testing on both real devices and emulators",
              "Enables testing across mobile environments seamlessly",
              "Use Smart Recording in the Intelligence Hub to capture test flows quickly",
              "Build and execute test cases efficiently with a unified testing experience across platforms",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "april-20-2026",
    date: "April 20, 2026",
    month: "April",
    year: "2026",
    badge: "IMPROVED",
    title: "April 20 Release",
    sections: [
      {
        heading: "Enhancements",
        items: [
          {
            subtitle: "Improved Agent Reliability for Code Editor",
            details: [
              "Background agents now run beyond 120 seconds in a fully detached mode and notify upon completion",
              "No forced timeouts - stop tasks anytime with live progress tracking",
              "A new verification subagent validates results before completion",
              "Sub-agents now support streaming with instant cancellation",
              "No more hallucinated answers in Code editor: the model avoids generating values without proper evidence",
              "Responses are re-verified when challenged (e.g., 'Are you sure?')",
              "Empty responses now display clear errors instead of blank outputs",
            ],
          },
          {
            subtitle: "UI Overhaul for Code Editor",
            details: [
              "Clean, modern interface with a minimal design and collapsible tool activity for improved readability",
              "Queue messages while agents run and continue working without interruption",
              "Quick actions: / for command palette and ? for keyboard shortcuts",
              "Syntax highlighting with expandable code blocks",
              "Compact permission popups with clear risk labels",
              "Automatically hides temporary agent-generated files",
            ],
          },
          {
            subtitle: "Faster Performance",
            details: [
              "Smoother and faster streaming with reduced overhead",
              "Handles long conversations (500+ messages) without slowdown",
              "Smarter prompt caching reduces token usage",
              "Background compaction improves performance without interruptions",
            ],
          },
          {
            subtitle: "Smarter Test Recording",
            details: [
              "Tab switches are reliably captured during recording",
              "'Continue on failure' is consistently respected",
              "Every step clearly displays its expected result",
              "More reliable element detection: accurately distinguishes similar elements across different pages",
              "Identifies repeated actions uniquely and introduces a DOMPath fallback locator",
            ],
          },
          {
            subtitle: "Smarter AI Assistance & Additional Updates",
            details: [
              "Supports large dataset generation without truncation issues",
              "Smarter failure handling using on-screen error messages",
              "Walnut Agent Setup 0.4.5.exe included",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "april-7-2026",
    date: "April 7, 2026",
    month: "April",
    year: "2026",
    badge: "NEW",
    title: "April 7 Release",
    sections: [
      {
        heading: "New",
        items: [
          {
            subtitle: "Figma Integration",
            details: [
              "Connect your Figma account directly to WalnutAI - no exports or copy-pasting required",
              "Select screens and automatically generate user stories and test cases",
              "Eliminates manual translation of designs into requirements",
            ],
          },
          {
            subtitle: "Code Repository Integration",
            details: [
              "Connect WalnutAI directly to your code repository",
              "Generate user stories and test cases based on actual code",
              "Keeps documentation aligned with implementation",
            ],
          },
          {
            subtitle: "Requirements Traceability Matrix (RTM)",
            details: [
              "Automatically builds RTM in the background",
              "Tracks epics, features, stories, test cases, and defects",
              "Provides full end-to-end traceability",
            ],
          },
          {
            subtitle: "Test Data Generation",
            details: [
              "Automatically generates complete datasets for testing",
              "Speeds up testing with tailored data",
              "Shortcut: Use @ in AI Healer → select Test Data Generation",
            ],
          },
        ],
      },
      {
        heading: "Enhancements",
        items: [
          {
            subtitle: "Multimodal LLM Integration",
            details: [
              "Support for multiple LLM models within a project",
              "Auto Mode selects the best model automatically",
              "Improves accuracy across modules",
            ],
          },
          {
            subtitle: "Jira Integration - Redesigned",
            details: [
              "Simplified settings with cleaner UI and bidirectional live sync with Jira",
              "Hierarchy support for Epics, Features, Stories",
              "Re-sync support and assignee mapping with custom issue types",
            ],
          },
          {
            subtitle: "Azure DevOps - Bidirectional Sync",
            details: [
              "Real-time sync of work items, updates, attachments, and comments",
              "Manual sync option available as Beta feature",
            ],
          },
          {
            subtitle: "Multi-Platform Testing Support",
            details: [
              "Supports API, Database, Mainframe, Android, and Hybrid testing",
              "Use Smart Recording for quick setup and unified testing across platforms",
            ],
          },
        ],
      },
    ],
  },
];

// Months list for sidebar navigation
const MONTHS_NAV = [
  { name: "September", items: ["september-29-2026", "september-16-2026"] },
  { name: "August", items: ["august-26-2026"] },
  { name: "July", items: ["july-19-2026"] },
  { name: "June", items: ["june-1-2026"] },
  { name: "May", items: ["may-8-2026"] },
  { name: "April", items: ["april-23-2026", "april-20-2026", "april-7-2026"] },
];

export default function ChangelogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeId, setActiveId] = useState<string>("september-29-2026");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut: Cmd/Ctrl + K to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (const item of CHANGELOG_DATA) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToRelease = (id: string) => {
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const filteredChangelog = CHANGELOG_DATA.filter((item) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();

    return (
      item.date.toLowerCase().includes(q) ||
      item.sections.some(
        (section) =>
          section.heading.toLowerCase().includes(q) ||
          section.items.some((feature) => {
            if (typeof feature === "string")
              return feature.toLowerCase().includes(q);
            return (
              feature.subtitle.toLowerCase().includes(q) ||
              feature.details.some((d) => d.toLowerCase().includes(q))
            );
          }),
      )
    );
  });

  return (
    <main className="flex flex-col min-h-screen pt-24 pb-20 relative overflow-hidden bg-transparent">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-[450px] bg-gradient-to-b from-orange-500/10 via-background to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-10 right-0 -mr-32 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-xs font-bold tracking-wider uppercase border border-orange-500/20 mb-4">
            <History className="w-3.5 h-3.5" /> Changelog
          </div>
          <AnimatedHeading as="h1" className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-foreground">
            Product Updates &{" "}
            <span className="text-orange-500">Release Notes</span>
          </AnimatedHeading>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Follow along as we build the AI ecosystem for software delivery -
            new features, improvements, and platform updates, day by day.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-16 relative">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-orange-500 transition-colors" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search updates, releases, or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-11 pr-20 py-3 text-sm bg-card border border-border/80 rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500 transition-all shadow-sm"
            />
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-muted text-[11px] font-medium text-muted-foreground border border-border/60">
                <span>⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        {/* Layout: Sticky Jump Sidebar + Timeline Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative">
          {/* --- SHADCN STYLE STICKY SIDEBAR --- */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28 space-y-6">
            <div className="rounded-2xl border border-border/70 bg-card/60 backdrop-blur-md p-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/60">
                <span className="text-xs font-bold tracking-wider uppercase text-muted-foreground">
                  Releases
                </span>
                <span className="text-xs font-bold text-orange-500">2026</span>
              </div>

              <nav className="space-y-4">
                {MONTHS_NAV.map((monthGroup) => {
                  const releases = CHANGELOG_DATA.filter((item) =>
                    monthGroup.items.includes(item.id),
                  );

                  return (
                    <div key={monthGroup.name} className="space-y-1">
                      <div className="text-[11px] font-semibold text-muted-foreground/80 uppercase tracking-wider px-2 py-1">
                        {monthGroup.name}
                      </div>
                      <div className="space-y-0.5">
                        {releases.map((release) => {
                          const isActive = activeId === release.id;
                          return (
                            <button
                              key={release.id}
                              onClick={() => scrollToRelease(release.id)}
                              className={cn(
                                "w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-left transition-all",
                                isActive
                                  ? "bg-orange-500/10 text-orange-500 font-semibold border border-orange-500/20"
                                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                              )}
                            >
                              <span className="truncate">
                                {release.date.replace(", 2026", "")}
                              </span>
                              {isActive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* --- TIMELINE CONTENT --- */}
          <div className="lg:col-span-9 space-y-16">
            {filteredChangelog.length === 0 ? (
              <div className="rounded-2xl border border-border/70 bg-card p-12 text-center">
                <p className="text-base text-muted-foreground">
                  No release notes found matching &#34;{searchQuery}&#34;.
                </p>
              </div>
            ) : (
              filteredChangelog.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-28 rounded-2xl border border-border/80 bg-card p-6 sm:p-8 shadow-sm transition-all hover:border-orange-500/40 hover:shadow-md"
                >
                  {/* Top Release Header Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-border/60">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                        <Calendar className="w-4 h-4 text-orange-500" />
                        <span>{item.date}</span>
                      </div>
                      <span className="text-muted-foreground/40">•</span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {item.id}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.badge === "NEW" && (
                        <Badge
                          variant="outline"
                          className="bg-orange-500/10 text-orange-500 border-orange-500/20 font-semibold text-xs"
                        >
                          <Sparkles className="w-3 h-3 mr-1" /> NEW
                        </Badge>
                      )}
                      {item.badge === "IMPROVED" && (
                        <Badge
                          variant="outline"
                          className="bg-blue-500/10 text-blue-500 border-blue-500/20 font-semibold text-xs"
                        >
                          <Zap className="w-3 h-3 mr-1" /> IMPROVED
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Sections and Items */}
                  <div className="space-y-8">
                    {item.sections.map((section, sIdx) => (
                      <div key={sIdx} className="space-y-4">
                        <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground flex items-center gap-2">
                          <span className="w-1.5 h-4 rounded-full bg-orange-500 inline-block" />
                          {section.heading}
                        </h3>

                        <div className="space-y-4">
                          {section.items.map((feature, fIdx) => (
                            <div key={fIdx} className="space-y-2">
                              {typeof feature === "string" ? (
                                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-muted/20 border border-border/40">
                                  <ArrowRight className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                                    {feature}
                                  </p>
                                </div>
                              ) : (
                                <div className="rounded-xl bg-muted/20 border border-border/50 p-4 space-y-2.5">
                                  <h4 className="font-semibold text-xs sm:text-sm text-foreground flex items-center gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                                    {feature.subtitle}
                                  </h4>
                                  <ul className="space-y-1.5 pl-5">
                                    {feature.details.map((detail, dIdx) => (
                                      <li
                                        key={dIdx}
                                        className="text-xs sm:text-sm text-muted-foreground leading-relaxed list-disc"
                                      >
                                        {detail}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
