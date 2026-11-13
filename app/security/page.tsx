import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Server,
  Database,
  Lock,
  KeyRound,
  Code2,
  Network,
  Activity,
  Award,
  RefreshCw,
  Handshake,
  UserCheck,
  Mail,
  AlertTriangle,
  Clock,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
} from "lucide-react";

export default function SecurityPage() {
  const sections = [
    { id: "overview", label: "Commitment to Security" },
    { id: "architecture", label: "1. Platform Architecture" },
    { id: "data-protection", label: "2. Data Protection & Encryption" },
    { id: "authentication", label: "3. Authentication & RBAC" },
    { id: "application-security", label: "4. Application & API Security" },
    { id: "network-security", label: "5. Network Security & Headers" },
    { id: "monitoring", label: "6. Monitoring & Incident Response" },
    { id: "compliance", label: "7. Compliance & Standards" },
    { id: "business-continuity", label: "8. Continuity & Disaster Recovery" },
    { id: "third-party", label: "9. Third-Party & Supply Chain" },
    { id: "responsibilities", label: "10. Customer Responsibilities" },
    { id: "reporting", label: "11. Contact & Vulnerability Reporting" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-orange-500/40 via-amber-500/20 to-orange-600/40 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Security &amp; Trust
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Security Policy
          </h1>
          <p className="text-lg sm:text-xl font-medium text-orange-500/90 pt-1">
            Your data security is our top priority
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-muted-foreground pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-orange-500" />
              Effective Date: March 2026
            </span>
            <span>•</span>
            <span>Last Updated: March 24, 2026</span>
            <span>•</span>
            <span className="font-semibold text-foreground/80">Version: 1.0</span>
          </div>
        </div>
      </section>

      {/* --- CONTENT CONTAINER WITH STICKY SIDEBAR --- */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Table of Contents Sticky Sidebar */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28 p-5 rounded-2xl bg-card/60 backdrop-blur-md border border-border/60 shadow-sm space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-orange-500" />
                  Security Navigation
                </div>
                <nav className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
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

                <div className="pt-4 border-t border-border/40 space-y-2">
                  <div className="text-xs text-muted-foreground">
                    Looking for accredited audit reports?
                  </div>
                  <Link
                    href="/reports"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-400"
                  >
                    Download ISO/IEC 27001 Report
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Security Document Body */}
            <div className="lg:col-span-8 space-y-10 text-foreground/90 leading-relaxed text-sm sm:text-base">
              {/* Commitment Box */}
              <div id="overview" className="scroll-mt-28 rounded-2xl p-6 bg-card/70 border border-border/70 space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-orange-500" />
                  Our Commitment to Security
                </h2>
                <p className="text-muted-foreground">
                  At WalnutAI, we understand that security is paramount when you entrust us with your testing data and automation workflows. We have implemented comprehensive security measures across our platform to protect your data, ensure system integrity, and maintain the highest standards of information security.
                </p>
                <p className="text-muted-foreground">
                  This document outlines our security practices, compliance commitments, and how we safeguard your information.
                </p>
              </div>

              {/* 1. Platform Security Architecture */}
              <section id="architecture" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Server className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">1. Platform Security Architecture</h2>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                      <Layers className="h-4 w-4 text-orange-500" />
                      Enterprise-Grade Infrastructure
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      WalnutAI is built on a modern, scalable architecture designed with security at its core:
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>
                        <strong className="text-foreground">Multi-Tenant Architecture:</strong> Complete data isolation between organizations with dedicated security boundaries.
                      </li>
                      <li>
                        <strong className="text-foreground">Microservices Design:</strong> Segmented services minimize attack surface and contain potential security incidents.
                      </li>
                      <li>
                        <strong className="text-foreground">Cloud-Native Deployment:</strong> Leveraging enterprise cloud infrastructure (AWS/Azure) with built-in security features.
                      </li>
                      <li>
                        <strong className="text-foreground">High Availability:</strong> Redundant systems ensure continuous operation and data protection.
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-orange-500" />
                      Technology Stack
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Our platform utilizes industry-standard, security-hardened technologies:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div className="p-3 rounded-lg border border-border/60 bg-muted/30">
                        <span className="font-semibold text-foreground block">Backend</span>
                        <span className="text-muted-foreground">Node.js with Express framework, secured with Helmet.js</span>
                      </div>
                      <div className="p-3 rounded-lg border border-border/60 bg-muted/30">
                        <span className="font-semibold text-foreground block">Database</span>
                        <span className="text-muted-foreground">MongoDB with encryption and role-based access control</span>
                      </div>
                      <div className="p-3 rounded-lg border border-border/60 bg-muted/30">
                        <span className="font-semibold text-foreground block">Caching</span>
                        <span className="text-muted-foreground">Redis with TLS encryption for session management</span>
                      </div>
                      <div className="p-3 rounded-lg border border-border/60 bg-muted/30">
                        <span className="font-semibold text-foreground block">Storage</span>
                        <span className="text-muted-foreground">AWS S3 / Azure Blob with encryption at rest and in transit</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. Data Protection */}
              <section id="data-protection" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Database className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">2. Data Protection</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                      <Lock className="h-4 w-4 text-orange-500" />
                      Encryption in Transit
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li><strong>TLS 1.3 encryption</strong> for all data transmission</li>
                      <li><strong>HTTPS</strong> for all API communications</li>
                      <li><strong>WSS (WebSocket Secure)</strong> for real-time connections</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground flex items-center gap-2">
                      <Lock className="h-4 w-4 text-orange-500" />
                      Encryption at Rest
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li><strong>AES-256 encryption</strong> for sensitive data fields</li>
                      <li><strong>Bcrypt password hashing</strong> with industry-standard cost factors</li>
                      <li>Encrypted API keys and integration tokens</li>
                      <li>Encrypted database backups</li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                  <h3 className="text-base font-semibold text-foreground">Data Isolation</h3>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Complete logical separation between customer organizations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Organization-scoped access controls on all data queries.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Indexed tenant identifiers for performance and security.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>No cross-tenant data access or leakage.</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 3. Authentication & Access Control */}
              <section id="authentication" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <KeyRound className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">3. Authentication &amp; Access Control</h2>
                </div>

                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-4">
                  <h3 className="text-base font-semibold text-foreground">User Authentication &amp; Session Security</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="space-y-2">
                      <strong className="text-foreground block">Robust Authentication</strong>
                      <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                        <li>Industry-standard bcrypt password hashing</li>
                        <li>Secure session management</li>
                        <li>JWT token support for API access</li>
                        <li>Password complexity requirements</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <strong className="text-foreground block">Session Security</strong>
                      <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                        <li>HttpOnly cookies prevent XSS attacks</li>
                        <li>SameSite attributes for CSRF protection</li>
                        <li>Configurable session timeouts</li>
                        <li>24-hour maximum session duration</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                  <h3 className="text-base font-semibold text-foreground">Role-Based Access Control (RBAC)</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
                    <li>Granular permission system based on user roles</li>
                    <li>Organization, project, and resource-level permissions</li>
                    <li>Principle of least privilege enforced across all resources</li>
                    <li>Audit logging of permission changes</li>
                  </ul>
                </div>
              </section>

              {/* 4. Application Security */}
              <section id="application-security" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Code2 className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">4. Application Security</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground">Secure Development Practices</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li>Security requirements integrated into development lifecycle</li>
                      <li>Regular security code reviews</li>
                      <li>Automated security testing in CI/CD pipeline</li>
                      <li>Input validation using Zod validation library</li>
                      <li>Continuous dependency scanning for vulnerabilities</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground">API Security</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li>Authentication required for all endpoints</li>
                      <li>Rate limiting to prevent abuse and denial of service</li>
                      <li>Request validation and sanitization</li>
                      <li>Secure error handling</li>
                      <li>OAuth 2.0 support for integrations</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 5. Network Security */}
              <section id="network-security" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Network className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">5. Network Security</h2>
                </div>

                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-4">
                  <h3 className="text-base font-semibold text-foreground">Infrastructure Protection</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="space-y-2">
                      <strong className="text-foreground block">Network Segmentation</strong>
                      <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                        <li>Private subnets for databases</li>
                        <li>Load balancers with DDoS protection</li>
                        <li>Firewall rules restricting traffic</li>
                        <li>VPN access for administration</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <strong className="text-foreground block">Security Headers</strong>
                      <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                        <li>Content Security Policy (CSP)</li>
                        <li>HTTP Strict Transport Security (HSTS)</li>
                        <li>X-Frame-Options (clickjacking prevention)</li>
                        <li>X-Content-Type-Options</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* 6. Monitoring & Incident Response */}
              <section id="monitoring" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Activity className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">6. Monitoring &amp; Incident Response</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground">24/7 Security Monitoring</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li>Real-time application monitoring</li>
                      <li>Security event logging and analysis</li>
                      <li>Anomaly detection for suspicious activities</li>
                      <li>Automated alerting for security events</li>
                      <li>Comprehensive audit logging</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                    <h3 className="text-base font-semibold text-foreground">Incident Response</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li>Dedicated security team with defined procedures</li>
                      <li>24/7 security incident monitoring</li>
                      <li>Documented incident response playbooks</li>
                      <li>Commitment to transparent communication</li>
                      <li>GDPR-compliant breach notification (72-hour requirement)</li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-4 text-xs sm:text-sm flex items-center justify-between flex-wrap gap-2">
                  <span className="font-semibold text-foreground">
                    Security Contact: Available 24/7 for security incidents
                  </span>
                  <a
                    href="mailto:assist@walnutai.ai"
                    className="font-semibold text-orange-500 hover:underline flex items-center gap-1"
                  >
                    <Mail className="h-4 w-4" />
                    assist@walnutai.ai
                  </a>
                </div>
              </section>

              {/* 7. Compliance & Certifications */}
              <section id="compliance" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Award className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">7. Compliance &amp; Certifications</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border/70 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground text-sm">GDPR Compliance</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                      <li>Data processing agreements</li>
                      <li>Right to access (data export)</li>
                      <li>Right to erasure (account deletion)</li>
                      <li>Privacy by design</li>
                      <li>72-hour breach notification</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground text-sm">CCPA Compliance</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                      <li>Transparent data practices</li>
                      <li>User rights to access/deletion</li>
                      <li>Opt-out mechanisms</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground text-sm">SOC 2 Type II</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                      <li>Security controls aligned</li>
                      <li>Regular third-party audits</li>
                      <li>Continuous monitoring</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-4 space-y-2">
                    <h3 className="font-semibold text-foreground text-sm">Industry Standards</h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                      <li>OWASP Top 10 compliance</li>
                      <li>ISO 27001 alignment</li>
                      <li>Security best practices</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 8. Business Continuity & Disaster Recovery */}
              <section id="business-continuity" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <RefreshCw className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">8. Business Continuity &amp; Disaster Recovery</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-2.5">
                    <h3 className="text-base font-semibold text-foreground">Data Backup</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li>Daily automated backups of all customer data</li>
                      <li>Encrypted backup storage</li>
                      <li>Geographic redundancy for disaster recovery</li>
                      <li>Regular backup restoration testing</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-2.5">
                    <h3 className="text-base font-semibold text-foreground">Recovery Commitments</h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                      <li className="flex justify-between border-b border-border/40 pb-1">
                        <span className="font-medium text-foreground">Recovery Time Objective (RTO):</span>
                        <span className="font-semibold text-orange-500">4 hours</span>
                      </li>
                      <li className="flex justify-between border-b border-border/40 pb-1">
                        <span className="font-medium text-foreground">Recovery Point Objective (RPO):</span>
                        <span className="font-semibold text-orange-500">24 hours</span>
                      </li>
                      <li className="flex justify-between pt-0.5">
                        <span className="font-medium text-foreground">Uptime SLA:</span>
                        <span className="font-semibold text-emerald-500">99.9%</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 9. Third-Party Security */}
              <section id="third-party" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <Handshake className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">9. Third-Party Security</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-2.5">
                    <h3 className="text-base font-semibold text-foreground">Vendor Management</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li>Security assessments of third-party services</li>
                      <li>Contractual security requirements</li>
                      <li>Regular vendor security reviews</li>
                      <li>Trusted enterprise cloud providers (AWS, Azure)</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-2.5">
                    <h3 className="text-base font-semibold text-foreground">Dependency Management</h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      <li>Continuous dependency monitoring</li>
                      <li>Automated vulnerability scanning</li>
                      <li>Timely security updates</li>
                      <li>Software supply chain security</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 10. Customer Security Responsibilities */}
              <section id="responsibilities" className="scroll-mt-28 space-y-4">
                <div className="flex items-center gap-2 text-foreground">
                  <UserCheck className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">10. Customer Security Responsibilities</h2>
                </div>
                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                  <p className="text-sm text-muted-foreground">
                    While we provide robust platform security, customers play a crucial role in maintaining overall security:
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>
                      <strong className="text-foreground">Account Security:</strong> Maintain strong, unique passwords.
                    </li>
                    <li>
                      <strong className="text-foreground">Access Management:</strong> Properly configure user roles and permissions.
                    </li>
                    <li>
                      <strong className="text-foreground">Credential Protection:</strong> Safeguard API keys and integration tokens.
                    </li>
                    <li>
                      <strong className="text-foreground">Security Awareness:</strong> Train team members on security practices.
                    </li>
                    <li>
                      <strong className="text-foreground">Prompt Reporting:</strong> Report suspected security issues immediately.
                    </li>
                  </ul>
                </div>
              </section>

              {/* 11. Contact & Support & Vulnerability Reporting */}
              <section id="reporting" className="scroll-mt-28 space-y-5">
                <div className="flex items-center gap-2 text-foreground">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight">11. Contact &amp; Support</h2>
                </div>

                {/* Reporting Vulnerabilities Box */}
                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                  <h3 className="text-base font-semibold text-foreground">Reporting Security Issues</h3>
                  <p className="text-sm text-muted-foreground">
                    If you discover a potential security vulnerability:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                    <li>
                      Email{" "}
                      <a href="mailto:assist@walnutai.ai" className="text-orange-500 hover:underline font-semibold">
                        assist@walnutai.ai
                      </a>{" "}
                      with details.
                    </li>
                    <li>Include description, steps to reproduce, and potential impact.</li>
                    <li>Do not publicly disclose until we&apos;ve addressed the issue.</li>
                    <li>We will acknowledge within 48 hours and provide updates.</li>
                  </ul>
                </div>

                {/* Our Security Commitment */}
                <div className="rounded-xl border border-border/70 bg-card/40 p-5 space-y-3">
                  <h3 className="text-base font-semibold text-foreground">Our Security Commitment</h3>
                  <p className="text-sm text-muted-foreground">
                    WalnutAI is committed to maintaining the highest standards of security and privacy. This security policy reflects our current practices and our ongoing commitment to protecting customer data.
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Continuous security monitoring and improvement</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Transparent communication about security practices</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Rapid response to security incidents</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Compliance with applicable regulations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Partnership with customers in maintaining security</span>
                    </li>
                  </ul>
                </div>

                {/* Contact Card */}
                <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-br from-card to-orange-500/5 p-6 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 text-foreground">
                    <Mail className="h-5 w-5 text-orange-500" />
                    <h3 className="text-xl font-bold tracking-tight">Security &amp; Support Inquiries</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Reach out to our security and operations team at:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 text-sm">
                    <a
                      href="mailto:assist@walnutai.ai"
                      className="p-3 rounded-xl border border-border/70 bg-card hover:border-orange-500/40 flex items-center gap-2 transition-colors font-semibold text-orange-500"
                    >
                      <Mail className="h-4 w-4" />
                      assist@walnutai.ai
                    </a>
                    <a
                      href="mailto:contact@walnutai.ai"
                      className="p-3 rounded-xl border border-border/70 bg-card hover:border-orange-500/40 flex items-center gap-2 transition-colors font-semibold text-foreground"
                    >
                      <Mail className="h-4 w-4 text-orange-500" />
                      contact@walnutai.ai
                    </a>
                  </div>

                  <div className="pt-4 border-t border-border/40 text-xs text-muted-foreground space-y-1">
                    <p>
                      <strong>Document Classification:</strong> Public | <strong>Version:</strong> 1.0 | <strong>Last Updated:</strong> March 24, 2026 | <strong>Next Scheduled Review:</strong> September 2026
                    </p>
                    <p>
                      &copy; 2025 WalnutAI. All rights reserved. This document represents WalnutAI&apos;s security practices as of the effective date.
                    </p>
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
