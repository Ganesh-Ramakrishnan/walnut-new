import type { MetadataRoute } from "next";
import { getAllSlugsFromWix } from "@/lib/blogData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.walnutai.ai";
  const now = new Date();

  // Static core routes across the site
  const staticRoutes = [
    // Core pages
    "",
    "/pricing",
    "/features",
    "/products",
    "/integrations",
    "/contact",
    "/blog",
    "/changelog",
    "/sitemap",

    // Interactive Estimators & Engineering Tools
    "/tools",
    "/tools/roi",
    "/tools/maintenance",
    "/tools/risk-loss",
    "/tools/time-to-market",

    // Products
    "/products/autopilot",
    "/products/intelligence-hub",
    "/products/jira-and-azure",
    "/products/vs-code",

    // Features
    "/features/ai-gap-analysis",
    "/features/ai-test-case-generation",
    "/features/analytics-llm-insights",
    "/features/auto-fix-defects",
    "/features/cloud-agent",
    "/features/code-to-story",
    "/features/figma-import",
    "/features/intelligence-hub",
    "/features/jira-azure-import",
    "/features/mcp-integration",
    "/features/multi-model-ai",
    "/features/rbac-audit-logs",
    "/features/requirement-traceability-matrix",
    "/features/smart-test-recording",
    "/features/test-execution-reporting",
    "/features/vscode-extension",

    // Trust, Security, Compliance & Legal
    "/privacy",
    "/terms",
    "/security",
    "/reports",
  ].map((route) => {
    let priority = 0.8;
    let changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly";

    if (route === "") {
      priority = 1.0;
      changeFrequency = "daily";
    } else if (
      route === "/pricing" ||
      route === "/features" ||
      route === "/products" ||
      route === "/blog" ||
      route === "/tools/roi"
    ) {
      priority = 0.9;
      changeFrequency = "daily";
    } else if (
      route === "/contact" ||
      route === "/tools" ||
      route.startsWith("/tools/")
    ) {
      priority = 0.85;
      changeFrequency = "weekly";
    } else if (
      route === "/privacy" ||
      route === "/terms" ||
      route === "/security" ||
      route === "/reports" ||
      route === "/sitemap"
    ) {
      priority = 0.6;
      changeFrequency = "monthly";
    }

    return {
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency,
      priority,
    };
  });

  // Dynamic blog routes (fetched from Wix Headless)
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getAllSlugsFromWix();
    blogRoutes = slugs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.error("Failed to fetch blog slugs for sitemap:", error);
  }

  return [...staticRoutes, ...blogRoutes];
}
