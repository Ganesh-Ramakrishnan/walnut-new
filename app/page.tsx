import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative pt-12 pb-8 md:pt-16 md:pb-12 lg:pt-20 lg:pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-500/40 via-purple-500/20 to-blue-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <Link
                href="/hackathon"
                className="inline-flex items-start sm:items-center gap-2 px-4 py-2 sm:py-1.5 rounded-2xl sm:rounded-full bg-black text-white text-xs sm:text-sm font-medium border border-transparent hover:bg-gray-900 transition-colors mb-6 text-left leading-relaxed sm:leading-normal max-w-full"
              >
                <span className="flex-1">
                  Hackathon 26–27 September 2026{" "}
                  <span className="inline-block sm:inline mx-1">·</span> ₹1
                  Lakh+ prize pool
                  <span className="font-semibold underline ml-1 whitespace-nowrap block mt-1 sm:mt-0 sm:inline">
                    Register now &rarr;
                  </span>
                </span>
              </Link>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-orange-500">
                AI-Powered SDLC Automation
              </h1>

              <h2 className="text-xl md:text-2xl font-semibold text-foreground/80 mb-4">
                From Requirements to Release - AI Orchestrated.
              </h2>
              <p className="text-lg text-foreground/60 max-w-2xl mb-6 leading-relaxed">
                Built for engineering leaders, QA teams, and developers who are
                done duct-taping tools together. WalnutAI eliminates that
                overhead - with AI that writes code, generates test cases,
                detects gaps, and keeps your entire SDLC connected. From your
                first prompt to your final release.
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8 w-full sm:w-auto">
                <Link
                  href="/signup"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-orange-500 text-white font-semibold text-lg hover:bg-orange-600 hover:-translate-y-0.5 transition-all shadow-lg shadow-orange-500/25"
                >
                  Start Free Trial
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    ></path>
                  </svg>
                </Link>
                <Link
                  href="https://www.youtube.com/@walnutai_ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-background border border-border text-foreground font-semibold text-lg hover:bg-muted transition-colors"
                >
                  <svg
                    className="w-5 h-5 mr-2 text-foreground/70"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    ></path>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  Watch 2-min demo
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-foreground/60 font-medium">
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  No credit card required
                </div>
                <div className="hidden sm:block text-border">•</div>
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  SOC2 Type II Certified
                </div>
                <div className="hidden sm:block text-border">•</div>
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  GDPR Ready
                </div>
              </div>
            </div>

            {/* Right Column: Stats Section */}
            <div className="relative flex flex-col w-full h-full justify-center lg:pl-10 group mt-8 lg:mt-0">
              {/* Animated Gradient Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[95%] aspect-square rounded-full bg-[conic-gradient(from_0deg,#7c2d12,#c2410c,#000000,#7c2d12)] animate-[spin_4s_linear_infinite] blur-[60px] pointer-events-none"></div>

              <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 w-full p-2 sm:p-8">
                <div className="col-span-2 flex flex-col items-start text-left pb-6 sm:pb-8 border-b border-border/40">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3">
                    87.8%
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    SWE-BENCHMARKED
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    439 of 500 real GitHub issues resolved
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    96%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Avg Requirement Coverage
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    80%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Cut release risk
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    15+ hrs
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Saved Per Sprint
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    5 min
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    First Gap Analysis
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Missing in 5 Minutes Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Find Out What{" "}
                <span className="text-orange-500">You're Missing</span> In 5
                Minutes
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                Upload one requirements document. Connect one repo. See the
                gaps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16 w-full text-center">
              {[
                "Sign up free (no credit card required)",
                "Upload a requirements doc or connect your Jira",
                "Connect your GitHub repo (read-only access)",
                "Get your first gap analysis in 5 minutes",
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center relative">
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-xl mb-4 border border-orange-500/20 z-10">
                    {idx + 1}
                  </div>
                  {/* Connector Line (Desktop) */}
                  {idx < 3 && (
                    <div className="hidden md:block absolute top-6 left-[60%] right-[-40%] h-[2px] bg-border z-0" />
                  )}
                  <p className="text-foreground/80 font-medium px-4">{step}</p>
                </div>
              ))}
            </div>

            <div className="bg-muted/50 border border-border/50 rounded-2xl px-6 py-5 inline-flex flex-col sm:flex-row items-center gap-3 text-center shadow-sm">
              <span className="text-orange-500 font-bold whitespace-nowrap">
                Outcome Promise :
              </span>
              <p className="text-foreground/80 text-sm sm:text-base">
                You'll discover at least 5 things you didn't know were missing.
                If not, we'll personally review your setup for free.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                What Teams Achieve Using{" "}
                <span className="text-orange-500">WalnutAI</span>
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Outcomes teams see in their first 90 days
              </h3>
              <p className="text-foreground/60 text-lg max-w-3xl">
                From faster sprints to fewer production defects - here's what
                changes when requirements, code, and testing run in one
                connected AI loop.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-6">
                <div className="text-orange-500 font-extrabold text-2xl uppercase tracking-tight">
                  Minutes, not days
                </div>
                <h3 className="text-3xl font-bold">
                  From Meeting Notes to Working Software
                </h3>
                <p className="text-foreground/70 text-lg leading-relaxed">
                  Teams that used to spend 3–4 days turning a product brief into
                  development-ready stories now do it before the meeting ends.
                  Drop a transcript, doc, or brief in - walk out with structured
                  requirements, assigned stories, and code already in progress.
                </p>

                {/* Dots indicator for slider simulation */}
                <div className="flex gap-2 mt-4">
                  <div className="h-2 w-8 bg-orange-500 rounded-full"></div>
                  <div className="h-2 w-2 bg-border rounded-full"></div>
                  <div className="h-2 w-2 bg-border rounded-full"></div>
                  <div className="h-2 w-2 bg-border rounded-full"></div>
                </div>
              </div>
              <div className="bg-background border border-border rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://www.walnutai.ai/_next/image?url=%2Fassets%2Fachieve1.png&w=1200&q=75"
                  alt="From Meeting Notes to Working Software"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- Built with Modern Tech Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40 overflow-hidden">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Built with{" "}
              <span className="text-orange-500">Modern Technologies</span>
            </h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
              Real outcomes from teams who stopped guessing and started knowing
              what's missing.
            </p>
          </div>

          {/* Simple simulated marquee with flex wrap */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-5xl mx-auto px-4 opacity-70">
            {[
              "RabbitMQ",
              "LangChain",
              "Python",
              "React",
              "PostgreSQL",
              "Docker",
              "Kubernetes",
              "AWS",
              "GraphQL",
              "Java",
              "Go",
              "JavaScript",
              "TypeScript",
              "Node.js",
              "Redis",
              "MongoDB",
            ].map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-muted/50 text-sm font-medium"
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

        {/* --- Features Section --- */}
        <section
          id="features"
          className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40"
        >
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                WalnutAI <span className="text-orange-500">Features</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
                AI-powered requirements, code generation, and automated test
                case generation across your software delivery lifecycle.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] border border-border/60 rounded-2xl overflow-hidden min-h-[400px] bg-background">
              {/* Feature List (Sidebar) */}
              <div className="flex flex-col border-r border-border/60 overflow-y-auto bg-muted/20">
                <button className="w-full px-6 py-4 text-left border-b border-border/60 border-l-4 border-l-orange-500 bg-muted/50 flex items-center gap-3">
                  <span className="text-xs font-bold text-orange-500 font-mono">
                    01
                  </span>
                  <span className="text-sm font-bold text-foreground">
                    AI-Orchestrated SDLC
                  </span>
                </button>
                {[
                  "Autonomous Code Generation",
                  "Continuous Gap Analysis",
                  "Requirements Engineering",
                  "AI Test Case Generation",
                  "Full Requirements Traceability",
                  "Auto-Fix Defects",
                ].map((feat, idx) => (
                  <button
                    key={idx}
                    className="w-full px-6 py-4 text-left border-b border-border/60 border-l-4 border-l-transparent hover:bg-muted/30 flex items-center gap-3 transition-colors"
                  >
                    <span className="text-xs font-bold text-foreground/40 font-mono">
                      0{idx + 2}
                    </span>
                    <span className="text-sm font-medium text-foreground/70">
                      {feat}
                    </span>
                  </button>
                ))}
              </div>

              {/* Feature Detail */}
              <div className="flex flex-col justify-center px-8 py-12 md:px-12 bg-background">
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-5xl font-black text-orange-500 leading-none">
                    80%
                  </span>
                  <span className="text-sm font-medium text-foreground/60">
                    faster delivery
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  AI-Orchestrated SDLC
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed mb-8 max-w-2xl">
                  From a single prompt to a fully built, tested application. AI
                  agents handle requirements, code, and testing - autonomously.
                </p>
                <Link
                  href="/features/ai-sdlc-automation"
                  className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
                >
                  Explore feature
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/features"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-orange-500/30 text-orange-500 font-semibold hover:bg-orange-500/5 transition-colors"
              >
                Explore all features →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
