import { AnimatedHeading } from "@/components/AnimatedHeading";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  ShieldCheck,
  Download,
  FileText,
  CheckCircle2,
  Lock,
  ArrowRight,
  ExternalLink,
  Award,
  Calendar,
} from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground">
      {/* Background Decorative Blur */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[350px] opacity-20 pointer-events-none blur-[120px] bg-gradient-to-tr from-orange-500/40 via-amber-500/20 to-orange-600/40 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-16 pb-12 px-4 sm:px-8 border-b border-border/40">
        <div className="container max-w-5xl mx-auto text-center">
          <Badge
            variant="outline"
            className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Trust & Security Center
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Compliance &amp; Security Reports
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            We are committed to the highest standards of data security, privacy,
            and regulatory compliance. Access and download official verification
            documents and certifications below.
          </p>
        </div>
      </section>

      {/* --- REPORTS GRID SECTION --- */}
      <section className="relative py-16 px-4 sm:px-8">
        <div className="container max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* ISO 27001 Featured Card */}
            <Card className="relative overflow-hidden border-border/80 bg-card hover:border-orange-500/40 transition-all duration-300 shadow-xl group flex flex-col justify-between h-full">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500" />
              <div>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20">
                        <Award className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold tracking-wider text-orange-500 uppercase">
                          Official Certification
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Valid &amp; Audited</span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-medium text-xs flex items-center gap-1"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      Compliant
                    </Badge>
                  </div>
                  <CardTitle className="text-xl sm:text-2xl font-bold text-foreground">
                    ISO/IEC 27001:2022 Certification
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground leading-relaxed pt-1">
                    Simplify3x Software has been certified compliant with the
                    Information Security Management System (ISMS) standard
                    ISO/IEC 27001:2022.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 pb-6 text-sm text-foreground/80">
                  <div className="rounded-lg bg-muted/40 border border-border/60 p-4 space-y-2">
                    <div className="flex items-start gap-2.5">
                      <Lock className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        Covers end-to-end data security policies, infrastructure
                        protection, and rigorous security control management.
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <FileText className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        Document Format: PDF (Official accredited Certificate of
                        Registration).
                      </span>
                    </div>
                  </div>
                </CardContent>
              </div>

              <CardFooter className="pt-0 flex flex-col sm:flex-row gap-3">
                <a
                  href="/assets/iso-27001.pdf"
                  download="Simplify3x-ISO-27001-2022-Certificate.pdf"
                  className="w-full sm:w-auto flex-1"
                >
                  <Button
                    size="lg"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-md shadow-orange-500/20"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Certificate
                  </Button>
                </a>
                <a
                  href="/assets/iso-27001.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-border hover:bg-muted font-medium text-foreground"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Preview
                  </Button>
                </a>
              </CardFooter>
            </Card>

            {/* Security Practices & Inquiries Card */}
            <Card className="relative overflow-hidden border-border/80 bg-card hover:border-blue-500/40 transition-all duration-300 shadow-xl group flex flex-col justify-between h-full">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />
              <div>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/20">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold tracking-wider text-blue-500 uppercase">
                          Security Standard
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Enterprise Grade</span>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-blue-500/30 bg-blue-500/10 text-blue-500 font-medium text-xs flex items-center gap-1"
                    >
                      <Lock className="h-3 w-3" />
                      Zero Trust
                    </Badge>
                  </div>
                  <CardTitle className="text-xl sm:text-2xl font-bold text-foreground">
                    Enterprise Security Overview
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground leading-relaxed pt-1">
                    Learn more about our role-based access control, encryption
                    in transit and at rest, and zero-data-retention AI model
                    policies.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 pb-6 text-sm text-foreground/80">
                  <div className="rounded-lg bg-muted/40 border border-border/60 p-4 space-y-2.5">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        Granular RBAC controls &amp; immutable audit trails.
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        TLS 1.3 in-transit and AES-256 data encryption at rest.
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        Strict multi-tenant data isolation &amp; no AI model
                        training.
                      </span>
                    </div>
                  </div>
                </CardContent>
              </div>

              <CardFooter className="pt-0 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/features/rbac-audit-logs"
                  className="w-full sm:w-auto flex-1"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-border hover:bg-muted text-foreground font-medium"
                  >
                    View RBAC &amp; Audit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact" className="w-full sm:w-auto flex-1">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full font-medium"
                  >
                    Request Security Packet
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
