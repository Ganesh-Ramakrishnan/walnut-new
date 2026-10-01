"use client";

import React, { useState } from "react";
import {
  Search,
  Sparkles,
  Zap,
  ArrowRight,
  Calendar,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

type BadgeType = "NEW" | "IMPROVED" | "FIXED";

interface UpdateItem {
  date: string;
  badge: BadgeType;
  title?: string;
  sections: {
    heading: string;
    items: (string | { subtitle: string; details: string[] })[];
  }[];
}

const CHANGELOG_DATA: UpdateItem[] = [
  {
    date: "September 16, 2026",
    badge: "NEW",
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
    date: "August 26, 2026",
    badge: "NEW",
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
              "Maintain a structured test repository that makes it easier to locate and manage test cases",
            ],
          },
        ],
      },
    ],
  },
  {
    date: "July 19, 2026",
    badge: "NEW",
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
            subtitle: "Figma to Story & Test Case",
            details: [
              "Generation Improved AI-powered generation of user stories and test cases from Figma designs with better requirement extraction.",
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
    date: "June 1, 2026",
    badge: "IMPROVED",
    sections: [
      {
        heading: "Updates",
        items: [
          {
            subtitle: "Smart Recording - New Features",
            details: [
              "You can now assign manual test cases to a smart recording session for better traceability",
              "Files can be attached directly within smart recording prompts to provide additional context",
              "Smart recording now supports all four browsers - Chrome, Firefox, Edge, and WebKit",
              "Existing test cases can be edited and extended with additional steps without starting a new recording session",
            ],
          },
          {
            subtitle: "Debugging & Execution",
            details: [
              "Step-by-step debug mode is now available, allowing you to pause and inspect each step individually",
              "Multi-browser execution is now supported in both Debug Mode and Chat with Buddy",
            ],
          },
          {
            subtitle: "Test Data",
            details: [
              "Environments for test data can now be created and managed directly from admin settings",
              "You can now insert rows and write test data using AI, reducing manual effort in test data preparation",
              "Test data import has been improved with faster performance, better error handling, and wider format support",
              "Test case history now provides a richer view with improved change tracking and audit trail",
            ],
          },
          {
            subtitle: "Android Improvements",
            details: [
              "AI recording and manual recording on Android are more stable with better element recognition",
            ],
          },
          {
            subtitle: "Suites",
            details: [
              "Failed test cases can be re-executed directly from the report view without going back to the suite",
              "Execution summary can be downloaded from the report screen",
              "Auto re-execute for failed test cases is now available as a setting within suite configuration",
            ],
          },
          {
            subtitle: "Project Context",
            details: [
              "Project context can be set at the workspace level and applies consistently across all modules",
              "Project context is now shared across Code, Story, Test Case, Gap Analysis, and VS Code, enabling consistent AI-powered insights throughout your workflow",
            ],
          },
          {
            subtitle: "Cloud Agents",
            details: [
              "You can now create a cloud agent that autonomously handles development tasks on your behalf, enabling end-to-end automation without manual intervention",
            ],
          },
        ],
      },
    ],
  },
  {
    date: "May 8, 2026",
    badge: "NEW",
    sections: [
      {
        heading: "Features",
        items: [
          {
            subtitle: "Smart Recording - Manual Mode",
            details: [
              "You can now record workflows manually inside the Intelligence Hub.",
              "Paste any URL and start recording your workflow step-by-step",
              "Test steps are automatically generated as you perform actions",
              "Captures complete XPath attributes, validations, and interactions",
              "Enable Reuse Session to persist cookies avoid repeated logins",
            ],
          },
          {
            subtitle: "Test Case Execution - Reuse Session",
            details: [
              "Speed up executions with session persistence across runs.",
              "Toggle Reuse Session during execution",
              "Automatically retains cookies across runs",
              "Eliminates repetitive steps like login and setup",
              "Improves execution speed and overall efficiency",
            ],
          },
          {
            subtitle: "Environment Management",
            details: [
              "Create and manage multiple test environments with ease.",
              "Create environments directly from Admin Settings",
              "Configure environment-specific values independently",
              "Maintain consistency across different testing setups",
            ],
          },
          {
            subtitle: "Test Data Generation",
            details: [
              "Generate structured test data instantly using AI.",
              "Right-click inside Test Data to open the prompt",
              "Describe the type of data you need",
              "Get structured, ready-to-use data instantly",
            ],
          },
          {
            subtitle: "Android & LambdaTest Support - Debug Mode",
            details: [
              "Device Selection: Android device picker now appears before debug sessions start",
              "Choose from local devices (ADB) or LambdaTest cloud devices",
              "Smart Device Detection: Automatically detects whether the test uses local devices or LambdaTest",
              "Displays only relevant devices based on configuration",
            ],
          },
        ],
      },
    ],
  },
  {
    date: "April 23, 2026",
    badge: "NEW",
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
              "ON (default): Automatically detects and adapts to UI changes (e.g., moved or updated elements). Keeps tests running without interruption",
              "OFF: Tests fail immediately if elements are not found. Useful for detecting intentional UI changes",
              "Improved error messaging when Auto-Heal is OFF. Clearly explains failures (e.g., \"Auto-Heal is OFF - couldn't find 'Username' field\")",
            ],
          },
          {
            subtitle: "Android Testing Support",
            details: [
              "WalnutAI now supports Android testing on both real devices and emulators",
              "Enables testing across mobile environments seamlessly",
              "Use Smart Recording in the Intelligence Hub to capture test flows quickly",
              "Build and execute test cases efficiently",
              "Provides a unified testing experience across platforms",
            ],
          },
        ],
      },
    ],
  },
  {
    date: "April 20, 2026",
    badge: "IMPROVED",
    sections: [
      {
        heading: "Enhancements",
        items: [
          {
            subtitle: "Improved Agent Reliability for Code Editor",
            details: [
              "Background agents now run beyond 120 seconds in a fully detached mode and notify upon completion",
              "No forced timeouts - stop tasks anytime",
              "Live progress tracking (e.g., iteration status)",
              "A new verification subagent validates results before completion",
              "Sub-agents now support streaming with instant cancellation",
            ],
          },
          {
            subtitle: "No more hallucinated answers in Code editor",
            details: [
              "The model avoids generating values or results without proper evidence",
              "Responses are re-verified when challenged (e.g., “Are you sure?”)",
              "Empty responses now display clear errors instead of blank outputs",
            ],
          },
          {
            subtitle: "UI Overhaul for Code Editor",
            details: [
              "Clean, modern interface with a minimal design",
              "Collapsible tool activity for improved readability",
              "Queue messages while agents run and continue working without interruption",
              "Quick actions: / for command palette and ? for keyboard shortcuts",
              "Syntax highlighting with expandable code blocks",
              "Compact permission popups with clear risk labels",
              "Automatically hides temporary agent-generated files",
            ],
          },
          {
            subtitle: "Faster performance",
            details: [
              "Smoother and faster streaming with reduced overhead",
              "Handles long conversations (500+ messages) without slowdown",
              "Smarter prompt caching reduces token usage",
              "Background compaction improves performance without interruptions",
            ],
          },
          {
            subtitle: "Smarter test recording",
            details: [
              "Tab switches are reliably captured during recording",
              "“Continue on failure” is consistently respected",
              "Every step clearly displays its expected result",
            ],
          },
          {
            subtitle: "More reliable element detection",
            details: [
              "Accurately distinguishes similar elements across different pages",
              "Identifies repeated actions (e.g., multi-step “Save” buttons) uniquely",
              "Introduces a DOMPath fallback locator for improved detection",
              "Enhanced attribute handling for more stable test steps",
            ],
          },
          {
            subtitle: "Smarter AI assistance",
            details: [
              "Supports large dataset generation without truncation issues",
              "Smarter failure handling using on-screen error messages",
            ],
          },
          {
            subtitle: "Additional update",
            details: ["Walnut Agent Setup 0.4.5.exe included"],
          },
        ],
      },
    ],
  },
  {
    date: "April 7, 2026",
    badge: "NEW",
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
              "Simplified settings with cleaner UI",
              "Bidirectional live sync with Jira",
              "Hierarchy support for Epics, Features, Stories",
              "Re-sync support and assignee mapping",
              "Custom issue types supported",
            ],
          },
          {
            subtitle: "Azure DevOps - Bidirectional Sync",
            details: [
              "Real-time sync of work items and updates",
              "Supports attachments and comments",
              "Manual sync option available",
              "Available as Beta feature",
            ],
          },
          {
            subtitle: "Multi-Platform Testing Support",
            details: [
              "Supports API, Database, Mainframe, Android, Hybrid",
              "Use Smart Recording for quick setup",
              "Unified testing across platforms",
            ],
          },
        ],
      },
    ],
  },
];

export default function ChangelogPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChangelog = CHANGELOG_DATA.filter((item) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();

    // Simple search filtering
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
    <main className="flex flex-col min-h-screen pt-24 pb-20 relative overflow-hidden bg-background">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-to-b from-orange-500/10 via-background to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 relative">
          <div className="inline-flex items-center justify-center p-3 bg-orange-500/10 text-orange-600 rounded-2xl mb-6">
            <Star className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground">
            Product Updates & Release Notes
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Follow along as we build the AI ecosystem for software delivery -
            new features, improvements, and platform updates, day by day.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-20 relative">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-orange-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search updates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-11 pr-16 py-4 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all shadow-sm"
            />
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded bg-muted text-[10px] font-medium text-muted-foreground border border-border">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-48 top-0 bottom-0 w-px bg-border hidden sm:block"></div>

          {filteredChangelog.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">
                No updates found matching your search.
              </p>
            </div>
          ) : (
            filteredChangelog.map((item, index) => (
              <div
                key={index}
                className="relative flex flex-col sm:flex-row gap-8 mb-20 group"
              >
                {/* Date Side */}
                <div className="sm:w-48 shrink-0 flex flex-col items-start sm:items-end pt-1 relative z-10 pr-8">
                  <div className="sticky top-24 flex flex-col sm:items-end gap-2">
                    <span className="text-sm font-semibold text-muted-foreground hidden sm:block text-right">
                      {item.date}
                    </span>
                    <span className="text-sm font-semibold text-muted-foreground sm:hidden flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4" /> {item.date}
                    </span>

                    {/* Badge */}
                    {item.badge === "NEW" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/10 px-2.5 py-0.5 text-xs font-semibold text-orange-600 border border-orange-500/20">
                        <Sparkles className="w-3 h-3" /> NEW
                      </span>
                    )}
                    {item.badge === "IMPROVED" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs font-semibold text-blue-600 border border-blue-500/20">
                        <Zap className="w-3 h-3" /> IMPROVED
                      </span>
                    )}
                  </div>

                  {/* Dot */}
                  <div className="hidden sm:block absolute right-0 top-3 translate-x-1/2 w-3 h-3 rounded-full bg-background border-2 border-orange-500 ring-4 ring-background shadow-sm transition-transform group-hover:scale-125 duration-300"></div>
                </div>

                {/* Content Side */}
                <div className="flex-1 bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:border-orange-500/30">
                  {item.title && (
                    <h2 className="text-2xl font-bold text-foreground mb-6">
                      {item.title}
                    </h2>
                  )}

                  <div className="flex flex-col gap-8">
                    {item.sections.map((section, sIdx) => (
                      <div key={sIdx}>
                        <h3 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border/50">
                          {section.heading}
                        </h3>
                        <div className="flex flex-col gap-5">
                          {section.items.map((feature, fIdx) => (
                            <div key={fIdx} className="flex flex-col gap-2">
                              {typeof feature === "string" ? (
                                <div className="flex items-start gap-2">
                                  <ArrowRight className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                                  <p className="text-muted-foreground leading-relaxed">
                                    {feature}
                                  </p>
                                </div>
                              ) : (
                                <>
                                  <h4 className="font-medium text-foreground">
                                    {feature.subtitle}
                                  </h4>
                                  <ul className="flex flex-col gap-2 pl-2">
                                    {feature.details.map((detail, dIdx) => (
                                      <li
                                        key={dIdx}
                                        className="flex items-start gap-2.5"
                                      >
                                        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 mt-2 shrink-0"></div>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                          {detail}
                                        </p>
                                      </li>
                                    ))}
                                  </ul>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
