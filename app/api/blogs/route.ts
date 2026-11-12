import { NextRequest, NextResponse } from "next/server";
import { getAllPostsFromWix } from "@/lib/blogData";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "6", 10) || 6));
  const cat = (searchParams.get("cat") || "").trim();
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const allPosts = await getAllPostsFromWix();
  let filtered = [...allPosts];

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
