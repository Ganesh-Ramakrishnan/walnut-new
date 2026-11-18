import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Lock,
  Eye,
  FileText,
  Server,
  Cpu,
  UserCheck,
  Building,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Database,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export default function PrivacyPage() {
  const sections = [
    { id: "overview", label: "Overview & Scope" },
    { id: "applicability", label: "Applicability" },
    { id: "information-collected", label: "Personal Information We Collect" },
    { id: "how-we-use", label: "How We Use Your Information" },
    { id: "disclosure", label: "How We Disclose Information" },
    { id: "ai-processing", label: "AI Model Processing" },
    { id: "security-retention", label: "Security & Retention" },
    { id: "rights-choices", label: "Your Rights & Choices" },
    { id: "end-users", label: "Notice to End Users" },
    { id: "changes-contact", label: "Changes & Contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-orange-500/40 via-amber-500/20 to-orange-600/40 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
          >
            <Shield className="h-3.5 w-3.5" />
            Legal &amp; Privacy
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground pt-1">
            <Clock className="h-4 w-4 text-orange-500" />
            <span>Last updated: March 2025</span>
          </div>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed pt-2">
            This Privacy Policy sets out how Simplify3x Software Private Limited (&ldquo;WalnutAI&rdquo;) collects, uses, protects, and handles your personal data when you interact with our platform and services.
          </p>
        </div>
      </section>

      {/* --- CONTENT CONTAINER WITH TABLE OF CONTENTS --- */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Table of Contents Sticky Sidebar */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28 p-5 rounded-2xl bg-card/60 backdrop-blur-md border border-border/60 shadow-sm space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-orange-500" />
                  Quick Navigation
                </div>
                <nav className="space-y-1">
                  {sections.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-xs py-1.5 px-2.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="pt-4 border-t border-border/40">
                  <div className="text-xs text-muted-foreground mb-2">
                    Need security or compliance reports?
                  </div>
                  <Link
                    href="/reports"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-400"
                  >
                    View ISO/IEC 27001 certificate
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Privacy Document Body */}
            <div className="lg:col-span-8 space-y-10 text-foreground/90 leading-relaxed text-sm sm:text-base">
              {/* Introduction Box */}
              <div className="rounded-2xl p-6 bg-card/70 border border-border/70 space-y-4">
                <p>
                  This Privacy Policy (&ldquo;<strong>Privacy Policy</strong>&rdquo;) applies to your use of our website{" "}
                  <a
                    href="https://app.walnutai.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-500 hover:underline font-medium inline-flex items-center gap-1"
                  >
                    https://app.walnutai.ai/
                    <ExternalLink className="h-3 w-3 inline" />
                  </a>{" "}
                  (&ldquo;<strong>Platform</strong>&rdquo;) and product offered through the Platform (hereinafter collectively referred to as &ldquo;<strong>Services</strong>&rdquo;) which are owned, controlled and operated by{" "}
                  <strong>Simplify3x Software Private Limited</strong>, a company incorporated under the laws of India, and having its registered office at Ground Floor, BCIT, Bhartiya City, RK Hegde Nagar, Bengaluru, Karnataka 560064 (&ldquo;<strong>Company</strong>&rdquo; or &ldquo;<strong>WalnutAI</strong>&rdquo;).
                </p>
                <p>
                  For the purposes of these Terms of Use, &ldquo;<strong>we</strong>&rdquo;, &ldquo;<strong>our</strong>&rdquo; and &ldquo;<strong>us</strong>&rdquo; shall mean the Company and &ldquo;<strong>you</strong>&rdquo; and &ldquo;<strong>your</strong>&rdquo;, shall mean a user of the Services, whether registered or not (&ldquo;<strong>User</strong>&rdquo;).
                </p>
                <p>
                  This Privacy Policy sets out what data we collect and how and why we use it, when you access the Services. You are advised to read the Privacy Policy carefully before accessing any Services. To access any Services, you are required to accept the terms of this Privacy Policy. By accepting this Privacy Policy, you signify that you have read, understood and agree to be bound by the same. We reserve the right to update or modify this Privacy Policy at any time without prior notice and such changes may be effective immediately. To this end, we request you to go through the Policy every time you access or use the Services.
                </p>

                {/* Consent Alert Callout */}
                <div className="mt-4 rounded-xl border border-orange-500/30 bg-orange-500/10 p-4 text-xs sm:text-sm text-foreground/95">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-orange-400 block mb-1 uppercase tracking-wide text-xs">
                        User Consent Notice
                      </strong>
                      <span>
                        BY ACCEPTING THE TERMS OF THE PRIVACY POLICY, YOU EXPRESSLY CONSENT TO WALNUTAI&apos;S COLLECTION, RETENTION, ANALYSIS, USE AND DISCLOSURE OF YOUR PERSONAL DATA IN ACCORDANCE THEREOF.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 1. Objective & Scope */}
              <section id="overview" className="scroll-mt-28 space-y-3">
                <div className="flex items-center gap-2 text-foreground">
                  <Eye className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Objective &amp; Scope</h2>
                </div>
                <p className="text-muted-foreground">
                  WalnutAI is committed to protect Users&apos; privacy and appropriately and responsibly use collected data. By way of this Privacy Policy, we aim to provide you a summary of our privacy practices regarding personal data that we collect and process of/about the User through various sources. The primary focus of this Privacy Policy is on the personal data collected and processed. Depending on the purposes of processing and your relationship with us as a data subject, we may provide additional customized privacy policies.
                </p>
                <p className="text-muted-foreground">
                  This Privacy Policy covers the categories of personal data collected, how we use or process such data, who are the recipients of such data, and your associated rights under applicable laws.
                </p>
              </section>

              {/* 2. Applicability */}
              <section id="applicability" className="scroll-mt-28 space-y-3">
                <div className="flex items-center gap-2 text-foreground">
                  <Building className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Applicability of this Privacy Policy</h2>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    If you are a customer of WalnutAI, this Privacy Policy does not apply to personal information or other data and information that we process on your behalf (if any) as your service provider (collectively, &ldquo;<strong>Customer Data</strong>&rdquo;). Our use of your Customer Data shall instead be governed by the terms and conditions of the separate terms of service that you have agreed to with us.
                  </p>
                  <p>
                    If you are using the Services as an employee, contractor or other representative of one of our customers and you have any questions about our privacy practices or would like to exercise any rights with respect to your personal information that we process on behalf of our customers, please contact the corresponding customer as we only process your personal information in our capacity as a service provider to our customer.
                  </p>
                </div>
              </section>

              {/* 3. Personal Information We Collect */}
              <section id="information-collected" className="scroll-mt-28 space-y-6">
                <div className="flex items-center gap-2 text-foreground">
                  <Database className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Personal Information We Collect</h2>
                </div>

                <div className="space-y-3 text-muted-foreground">
                  <p>
                    You may choose to interact with the Services in ways that provide us with your personal information. In some instances, a User ID is generated for form and URL tracking, page views, page pings and usage counts in order to ascertain product performance and development. The amount and type of information that WalnutAI gathers depends on the nature of your interaction with us, as well as the amount of information you choose to share.
                  </p>
                  <p>
                    Like most website operators, WalnutAI automatically collects:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      <strong>Technical Information:</strong> Technical information about your device including your device&apos;s internet protocol (IP) address, device type (e.g., phone, tablet), unique identifiers (including identifiers used for advertising purposes), language settings, mobile device carrier, radio/network information (e.g., WiFi, LTE, 4G), and general location information such as city, state or geographic area.
                    </li>
                    <li>
                      <strong>Online Activity Data:</strong> Information about your visit to the Services and online activity data (such as the referral URL, the content viewed and the content interacted with).
                    </li>
                  </ul>
                </div>

                {/* Information You Provide Directly */}
                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-4">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-orange-500" />
                    Information You Provide Directly
                  </h3>

                  <div className="space-y-4 text-sm text-muted-foreground">
                    <div>
                      <strong className="text-foreground block mb-1">Account and Profile Information</strong>
                      <p className="mb-2">When you register, create or modify your profile, set preferences, or make purchases, we collect information such as:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Your name</li>
                        <li>Email address</li>
                        <li>Contact information (e.g., phone number, address)</li>
                        <li>Optional profile details (e.g., display name, role)</li>
                        <li>Preferences you set within the Services</li>
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-border/40">
                      <strong className="text-foreground block mb-1">Content Within WalnutAI</strong>
                      <p className="mb-2">When you use WalnutAI products, we collect and store content you create, upload, or interact with. This includes, but is not limited to:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Comments and feedback within the Services</li>
                        <li>Files you upload (e.g., documents, images, code, configuration files)</li>
                        <li>Links you share within the platform</li>
                        <li>Feedback you provide on AI-generated responses (e.g., thumbs up/down) and other feedback provided directly to us via email, calls, messages</li>
                        <li>Any other information included in the content described above</li>
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-lg bg-orange-500/10 border border-orange-500/20 text-foreground/90">
                      <span className="font-semibold text-orange-400 block mb-1">Important Note for On-Premises Users</span>
                      If you use an on-premises version of the Services (where you host the software), we do not store or transmit your content, except for limited data collection permitted by your administrator. This limited data includes:
                      <ul className="list-disc pl-5 mt-1.5 space-y-0.5 text-muted-foreground text-xs sm:text-sm">
                        <li>Usage data that is anonymized to prevent identification of you or your organization</li>
                        <li>Clickstream data about how you interact with features</li>
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-border/40">
                      <strong className="text-foreground block mb-1">Website Content</strong>
                      <p className="mb-2">When you interact with our websites (including web forms and inquiries, information and demo requests, and our Community portal), we collect content you submit, such as:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Your name and contact information</li>
                        <li>Feedback and comments</li>
                        <li>Posts and interactions on our Community portal</li>
                        <li>Responses to surveys, contests, promotions, sweepstakes, activities, or events</li>
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-border/40">
                      <strong className="text-foreground block mb-1">Support Interactions</strong>
                      <p className="mb-2">If you contact our customer support, we collect information related to your request, including:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Your name and contact information</li>
                        <li>A summary of the problem</li>
                        <li>Any documentation, screenshots, or other information you provide to help us resolve the issue</li>
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-border/40">
                      <strong className="text-foreground block mb-1">Billing Information</strong>
                      <p className="mb-2">For paid Services, we collect billing and payment information, such as:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Billing representative&apos;s name and contact information</li>
                        <li>Payment card details (collected via secure payment processing services)</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Information We Collect Automatically */}
                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-4">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground flex items-center gap-2">
                    <Server className="h-4 w-4 text-orange-500" />
                    Information We Collect Automatically
                  </h3>

                  <div className="space-y-4 text-sm text-muted-foreground">
                    <div>
                      <strong className="text-foreground block mb-1">Usage Data</strong>
                      <p className="mb-2">We track how you use the Services, including:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Features you use</li>
                        <li>Links you click</li>
                        <li>Type, size, and filenames of attachments you upload</li>
                        <li>Search terms you enter</li>
                        <li>How you interact with other users (e.g., collaboration patterns)</li>
                        <li>Teams and individuals you work with most frequently</li>
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-border/40">
                      <strong className="text-foreground block mb-1">Device and Connection Information</strong>
                      <p className="mb-2">We collect information about the devices you use to access the Services, including:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>Connection type and settings</li>
                        <li>Operating system</li>
                        <li>Browser type</li>
                        <li>IP address</li>
                        <li>URLs of referring/exit pages</li>
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-border/40">
                      <strong className="text-foreground block mb-1">Cookies and Other Tracking Technologies</strong>
                      <p>
                        We and our third-party partners (e.g., advertising and analytics providers) use cookies, web beacons, device identifiers, pixels, and similar technologies to provide functionality, recognize you across different Services and devices, and gather analytics.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Information from Other Sources */}
                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-4">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground flex items-center gap-2">
                    <FileText className="h-4 w-4 text-orange-500" />
                    Information from Other Sources
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We may receive information about you from sources other than directly from you, and we may combine this information with other data we collect. These sources include:
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <strong className="text-foreground">Other Users of the Services:</strong> Other users may mention you in content, provide your email to invite you, or administrators may provide your contact information.
                    </li>
                    <li>
                      <strong className="text-foreground">Linked Third-Party Services:</strong> When you or your administrator link your WalnutAI account to third-party services (e.g., Google, GitHub, Jira), we receive information as permitted by your settings and the third-party service&apos;s privacy policy.
                    </li>
                    <li>
                      <strong className="text-foreground">WalnutAI Affiliates:</strong> We receive information from our affiliates within the WalnutAI corporate group, subject to their terms and policies.
                    </li>
                    <li>
                      <strong className="text-foreground">WalnutAI Partners and Resellers:</strong> We receive information from our global network of partners and resellers including billing and contact information, company name, and services you&apos;ve purchased or expressed interest in.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 4. How We Use Your Information */}
              <section id="how-we-use" className="scroll-mt-28 space-y-4">
                <div className="flex items-center gap-2 text-foreground">
                  <Sparkles className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">How We Use Your Information</h2>
                </div>
                <p className="text-muted-foreground">
                  We use the information we collect for the following purposes:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground">Providing &amp; Improving Services</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                      <li>Operating and maintaining the Services</li>
                      <li>Processing transactions</li>
                      <li>Authenticating identity upon login</li>
                      <li>Providing responsive customer support</li>
                      <li>Tailoring features and enhancing productivity</li>
                      <li>Combining information across multiple Services for an integrated experience</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground">Research and Development</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                      <li>Troubleshooting and identifying trends in activity</li>
                      <li>Improving existing features and engineering new technologies</li>
                      <li>Analyzing AI outputs to elevate model performance</li>
                      <li>Testing early features with select users</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground">Communicating with You</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                      <li>Transactional communications (confirmations, security notices, subscription alerts)</li>
                      <li>Tailored communications based on platform activity</li>
                      <li>Onboarding and training guidance</li>
                      <li>Responding to inquiries, requests, and web form submissions</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground">Safety, Security &amp; Marketing</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                      <li>Verifying user accounts and authorized activity</li>
                      <li>Detecting, preventing, and responding to incidents</li>
                      <li>Guarding against deceptive, fraudulent, or unlawful conduct</li>
                      <li>Product updates, feature releases, and newsletters (opt-out available anytime)</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 5. How We Disclose Your Information */}
              <section id="disclosure" className="scroll-mt-28 space-y-3">
                <div className="flex items-center gap-2 text-foreground">
                  <FileText className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">How We Disclose Your Information</h2>
                </div>
                <p className="text-muted-foreground">
                  To provide and support our Services, which include collaboration features, we may disclose your information as described below.{" "}
                  <strong className="text-foreground">We do not sell your personal information for monetary consideration.</strong>
                </p>

                <div className="space-y-3 pt-2 text-sm text-muted-foreground">
                  <div className="p-3.5 rounded-lg border border-border/50 bg-card/30">
                    <strong className="text-foreground block mb-0.5">Disclosures to Other Service Users</strong>
                    When you use the Services, certain information about you may be visible to other users, including collaboration content, profile information, and managed account data.
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/50 bg-card/30">
                    <strong className="text-foreground block mb-0.5">Service Providers</strong>
                    We use third-party service providers for website development, hosting, payment processing, analytics, marketing, and other operations.
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/50 bg-card/30">
                    <strong className="text-foreground block mb-0.5">WalnutAI Partners and Resellers</strong>
                    We share information with partners who provide consulting, sales, support, and technical services.
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/50 bg-card/30">
                    <strong className="text-foreground block mb-0.5">Third-Party Apps</strong>
                    If you install third-party apps within the Services, these apps may access your account and information.
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/50 bg-card/30">
                    <strong className="text-foreground block mb-0.5">Legal Compliance</strong>
                    We may disclose information to comply with laws, enforce agreements, or protect rights, property, and safety.
                  </div>
                </div>
              </section>

              {/* 6. AI Model Processing and Third-Party Responsibility */}
              <section id="ai-processing" className="scroll-mt-28 space-y-4">
                <div className="flex items-center gap-2 text-foreground">
                  <Cpu className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                    AI Model Processing and Third-Party Responsibility
                  </h2>
                </div>
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-3 text-muted-foreground text-sm sm:text-base">
                  <p>
                    WalnutAI may enable users to submit, process, or transmit data through artificial intelligence models or services that are owned, operated, or provided by third-party providers (&ldquo;<strong>AI Models</strong>&rdquo;). WalnutAI does not own, control, or operate these AI Models and acts solely as an orchestration and facilitation layer that enables interaction between users and such third-party AI services.
                  </p>
                  <p>
                    Any data, prompts, inputs, files, or other information submitted through WalnutAI for processing by AI Models may be transmitted to and processed by the respective third-party AI service providers in accordance with their own privacy policies, terms of service, and data handling practices. WalnutAI does not assume responsibility or liability for the processing, storage, security, or use of such data by these third-party AI Model providers.
                  </p>
                </div>
              </section>

              {/* 7. Data Security and Storage & Data Retention */}
              <section id="security-retention" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Lock className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Data Security, Storage &amp; Retention</h2>
                </div>

                <div className="space-y-3 text-muted-foreground">
                  <h3 className="text-base font-semibold text-foreground">Data Security and Storage</h3>
                  <p>
                    We employ industry-standard technical and organizational measures to protect your information from unauthorized access, use, or disclosure. These measures include encryption of data in transit and at rest, access controls, regular security assessments, and vulnerability testing.
                  </p>
                  <p>
                    However, no security system is entirely impenetrable. Due to the inherent nature of the internet, we cannot guarantee absolute security. We strive to protect your information, but we cannot warrant the security of any information you transmit to us or store on the Services.
                  </p>
                </div>

                <div className="space-y-3 text-muted-foreground pt-2">
                  <h3 className="text-base font-semibold text-foreground">Data Retention</h3>
                  <p>
                    The length of time we retain your information depends on the type of information. After the retention period, we will either delete or de-identify your information. If deletion or de-identification is not immediately possible (e.g., due to storage in backup archives), we will securely store your information and isolate it from further use until deletion or de-identification can be completed.
                  </p>
                </div>
              </section>

              {/* 8. Your Rights and Choices */}
              <section id="rights-choices" className="scroll-mt-28 space-y-4">
                <div className="flex items-center gap-2 text-foreground">
                  <UserCheck className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Your Rights and Choices</h2>
                </div>
                <p className="text-muted-foreground">
                  You have several rights and choices regarding your personal information:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-lg border border-border/60 bg-card/40">
                    <span className="font-semibold text-foreground block text-sm mb-1">Access</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Request information about how we process your personal data and obtain a copy.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/60 bg-card/40">
                    <span className="font-semibold text-foreground block text-sm mb-1">Correction</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Request that we correct inaccurate or incomplete details about you.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/60 bg-card/40">
                    <span className="font-semibold text-foreground block text-sm mb-1">Deletion</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Request that we delete your personal information, subject to statutory exceptions.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/60 bg-card/40">
                    <span className="font-semibold text-foreground block text-sm mb-1">Objection</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Object to our processing of your personal information, including for direct marketing.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/60 bg-card/40">
                    <span className="font-semibold text-foreground block text-sm mb-1">Restriction</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Request that we restrict the processing of your personal data under certain conditions.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/60 bg-card/40">
                    <span className="font-semibold text-foreground block text-sm mb-1">Data Portability</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Receive a structured, machine-readable copy of personal information you provided.
                    </span>
                  </div>
                  <div className="p-3.5 rounded-lg border border-border/60 bg-card/40 sm:col-span-2">
                    <span className="font-semibold text-foreground block text-sm mb-1">Withdraw Consent</span>
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      If we process your information based on consent, you may revoke that consent at any time.
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-border/70 bg-card/60 p-4 space-y-2 mt-3">
                  <h3 className="font-semibold text-foreground text-sm">How to Exercise Your Rights</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                    <li>Update your profile information directly through your <strong>Account Settings</strong>.</li>
                    <li>
                      Contact us at{" "}
                      <a
                        href="mailto:contact@walnutai.ai"
                        className="text-orange-500 hover:underline font-medium"
                      >
                        contact@walnutai.ai
                      </a>{" "}
                      for all privacy requests.
                    </li>
                    <li>If your organization manages your account, please contact your administrator first.</li>
                  </ul>
                </div>
              </section>

              {/* 9. Notice to End Users */}
              <section id="end-users" className="scroll-mt-28 space-y-3">
                <div className="flex items-center gap-2 text-foreground">
                  <Building className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                    Notice to End Users (Organizational Accounts)
                  </h2>
                </div>
                <p className="text-muted-foreground">
                  If your organization provides you with access to the Services, your organization is the administrator and is responsible for your account. Your use of the Services is subject to your organization&apos;s policies. Direct any data privacy questions to your administrator.
                </p>
              </section>

              {/* 10. Changes to This Privacy Policy & Contact Us */}
              <section id="changes-contact" className="scroll-mt-28 space-y-6 pt-2">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-foreground">
                    <FileText className="h-5 w-5 text-orange-500" />
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Changes to This Privacy Policy</h2>
                  </div>
                  <p className="text-muted-foreground">
                    We may update this Privacy Policy from time to time. We will post any changes on this page. For significant changes, we will provide a more prominent notice. We encourage you to review this Privacy Policy periodically. If you disagree with any changes, you must stop using the Services and deactivate your account.
                  </p>
                </div>

                {/* Contact Card */}
                <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-br from-card to-orange-500/5 p-6 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 text-foreground">
                    <Mail className="h-5 w-5 text-orange-500" />
                    <h2 className="text-xl font-bold tracking-tight">Contact Us</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    If you have questions or concerns about this Privacy Policy or our data practices, please reach out to us:
                  </p>

                  <div className="space-y-3 text-sm text-foreground/90">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-orange-500 shrink-0 mt-1" />
                      <div>
                        <strong>Simplify3x Software Private Limited</strong>
                        <p className="text-muted-foreground text-xs sm:text-sm">
                          Ground Floor, BCIT, Bhartiya City, RK Hegde Nagar, Bengaluru, Karnataka 560064
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-orange-500 shrink-0" />
                      <div className="text-xs sm:text-sm">
                        <span className="text-muted-foreground mr-1.5">Email:</span>
                        <a
                          href="mailto:contact@walnutai.ai"
                          className="text-orange-500 hover:underline font-semibold"
                        >
                          contact@walnutai.ai
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
