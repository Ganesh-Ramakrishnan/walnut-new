import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { isAuthenticated } from "@/lib/auth";
import { sanitizeBlogContent, sanitizeText } from "@/lib/sanitize";
import Blog from "@/models/Blog";
import { livePostFilter } from "@/lib/blogData";
import { blogPosts } from "@/data/blogPosts";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "6", 10) || 6));
  const cat = (searchParams.get("cat") || "").trim();
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  // If MONGODB_URI is not set, silently serve fallback mock posts
  if (!process.env.MONGODB_URI) {
    let filtered = [...blogPosts];

    if (cat && cat.toLowerCase() !== "latest" && cat.toLowerCase() !== "all") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === cat.toLowerCase()
      );
    }

    if (q) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice((safePage - 1) * limit, safePage * limit);

    return NextResponse.json({
      posts: paginated,
      total,
      page: safePage,
      limit,
      totalPages,
    });
  }

  try {
    await connectDB();

    if (searchParams.get("all") === "1") {
      const blogs = await Blog.find({}, { content: 0, faqs: 0 })
        .sort({ date: -1 })
        .lean();
      return NextResponse.json(blogs);
    }

    const andFilters: Record<string, unknown>[] = [livePostFilter()];

    if (cat && cat.toLowerCase() !== "latest" && cat.toLowerCase() !== "all") {
      andFilters.push({
        category: { $regex: new RegExp(`^${cat.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") },
      });
    }

    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(escaped, "i");
      andFilters.push({
        $or: [{ title: re }, { excerpt: re }, { tags: re }],
      });
    }

    const filter: Record<string, unknown> =
      andFilters.length === 1 ? andFilters[0] : { $and: andFilters };

    const total = await Blog.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);

    const posts = await Blog.find(filter, { content: 0, faqs: 0 })
      .sort({ date: -1, createdAt: -1 })
      .skip((safePage - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json({
      posts,
      total,
      page: safePage,
      limit,
      totalPages,
    });
  } catch (error) {
    console.warn("MongoDB query failed, falling back to static posts:", error);

    // Fallback gracefully to static data
    let filtered = [...blogPosts];

    if (cat && cat.toLowerCase() !== "latest" && cat.toLowerCase() !== "all") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === cat.toLowerCase()
      );
    }

    if (q) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice((safePage - 1) * limit, safePage * limit);

    return NextResponse.json({
      posts: paginated,
      total,
      page: safePage,
      limit,
      totalPages,
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();

    const {
      title,
      slug,
      excerpt,
      content,
      date,
      author,
      authorTitle,
      authorLinkedin,
      image,
      category,
      tags,
      faqs,
      seoTitle,
      metaDescription,
      relatedLinks,
      published,
      publishAt,
    } = body;

    if (!title || !slug || !excerpt || !content || !category) {
      return NextResponse.json(
        { error: "Missing required fields: title, slug, excerpt, content, category" },
        { status: 400 }
      );
    }

    const existing = await Blog.findOne({ slug });
    if (existing) {
      return NextResponse.json(
        { error: "A blog post with this slug already exists" },
        { status: 409 }
      );
    }

    const post = await Blog.create({
      title: sanitizeText(title),
      slug: sanitizeText(slug),
      excerpt: sanitizeText(excerpt),
      content: sanitizeBlogContent(content),
      date: date || new Date().toISOString().split("T")[0],
      author: sanitizeText(author || "WalnutAI Team"),
      authorTitle: sanitizeText(authorTitle || ""),
      authorLinkedin: sanitizeText(authorLinkedin || ""),
      image: sanitizeText(image || ""),
      category: sanitizeText(category),
      tags: Array.isArray(tags) ? tags.map((t: string) => sanitizeText(t)) : [],
      faqs: Array.isArray(faqs) ? faqs : [],
      seoTitle: sanitizeText(seoTitle || ""),
      metaDescription: sanitizeText(metaDescription || ""),
      relatedLinks: Array.isArray(relatedLinks) ? relatedLinks : [],
      published: published !== undefined ? Boolean(published) : true,
      publishAt: publishAt ? new Date(publishAt) : undefined,
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("POST /api/blogs error:", error);
    return NextResponse.json({ error: "Failed to create blog post" }, { status: 500 });
  }
}

