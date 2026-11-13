"use client";

import { Suspense, useEffect, useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Calendar,
  User,
  Search,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";
import { cdnUrl } from "@/lib/cdn";
import { BlogBreadcrumbs } from "@/components/BlogBreadcrumbs";
import { AnimatedHeading } from "@/components/AnimatedHeading";

interface BlogPostItem {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorTitle?: string;
  image?: string;
  category: string;
  tags?: string[];
}

interface ApiResponse {
  posts: BlogPostItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const CATEGORIES = [
  "All",
  "Product & Engineering",
  "AI & Quality Engineering",
  "Tutorials",
  "Company",
];

function BlogListingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [, startTransition] = useTransition();

  const initialPage = parseInt(searchParams.get("page") || "1", 10) || 1;
  const initialCategory = searchParams.get("cat") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(initialPage);
  const [selectedCat, setSelectedCat] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(true);

  // Sync state from query params on back/forward navigation
  useEffect(() => {
    const qPage = parseInt(searchParams.get("page") || "1", 10) || 1;
    const qCat = searchParams.get("cat") || "All";
    const qSearch = searchParams.get("q") || "";
    setPage(qPage);
    setSelectedCat(qCat);
    setSearchQuery(qSearch);
  }, [searchParams]);

  useEffect(() => {
    let isCancelled = false;
    setLoading(true);

    const params = new URLSearchParams();
    params.set("page", page.toString());
    params.set("limit", "6");
    if (selectedCat && selectedCat !== "All") {
      params.set("cat", selectedCat);
    }
    if (searchQuery.trim()) {
      params.set("q", searchQuery.trim());
    }

    fetch(`/api/blogs?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data: ApiResponse) => {
        if (!isCancelled) {
          setPosts(data.posts || []);
          setTotal(data.total || 0);
          setTotalPages(data.totalPages || 1);
        }
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
      })
      .finally(() => {
        if (!isCancelled) setLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [page, selectedCat, searchQuery]);

  const updateURL = (newPage: number, newCat: string, newQ: string) => {
    const params = new URLSearchParams();
    if (newPage > 1) params.set("page", newPage.toString());
    if (newCat && newCat !== "All") params.set("cat", newCat);
    if (newQ.trim()) params.set("q", newQ.trim());

    startTransition(() => {
      const qs = params.toString();
      router.push(qs ? `/blog?${qs}` : "/blog");
    });
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCat(cat);
    setPage(1);
    updateURL(1, cat, searchQuery);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    updateURL(1, selectedCat, searchQuery);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    updateURL(newPage, selectedCat, searchQuery);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Breadcrumbs */}
      <div className="flex justify-start mb-6">
        <BlogBreadcrumbs />
      </div>

      {/* Header */}
      <header className="text-left max-w-3xl mb-14">
        <AnimatedHeading
          as="h1"
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground mb-4"
        >
          WalnutAI Blog
        </AnimatedHeading>
        <p className="text-lg text-muted-foreground">
          Insights, deep-dives, and updates on AI-driven quality engineering,
          autonomous test generation, and modern developer workflows.
        </p>
      </header>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 pb-6 border-b border-border">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 items-center">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCat.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-10 pr-4 py-2 rounded-full text-sm bg-muted/60 border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-foreground"
          />
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
        </form>
      </div>

      {/* Posts Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="rounded-2xl border border-border bg-card flex flex-col overflow-hidden animate-pulse"
            >
              {/* Image banner skeleton matching aspect-video */}
              <div className="aspect-video w-full bg-muted" />

              {/* Card body matching exact paddings and structure */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category badge */}
                  <div className="h-5 w-24 bg-muted rounded-full mb-3" />

                  {/* Title (2 lines) */}
                  <div className="space-y-2 mb-3">
                    <div className="h-6 bg-muted rounded-md w-11/12" />
                    <div className="h-6 bg-muted rounded-md w-3/4" />
                  </div>

                  {/* Excerpt (3 lines) */}
                  <div className="space-y-2 mb-4">
                    <div className="h-4 bg-muted/70 rounded w-full" />
                    <div className="h-4 bg-muted/70 rounded w-5/6" />
                    <div className="h-4 bg-muted/70 rounded w-2/3" />
                  </div>
                </div>

                {/* Footer with author and date */}
                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <div className="h-4 bg-muted/80 rounded w-24" />
                  <div className="h-4 bg-muted/80 rounded w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-24 rounded-2xl border border-dashed border-border p-12">
          <p className="text-lg font-medium text-foreground mb-1">
            No articles found
          </p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search criteria or selecting a different
            category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => {
            const img = cdnUrl(post.image);
            return (
              <article
                key={post.slug}
                className="group rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
              >
                {img ? (
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative aspect-video w-full overflow-hidden bg-muted"
                  >
                    <Image
                      src={img}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                ) : (
                  <div className="aspect-video w-full bg-muted/40 flex items-center justify-center text-muted-foreground">
                    <Tag className="w-8 h-8 opacity-40" />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                        {post.category}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <time dateTime={post.date}>{post.date}</time>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-4">
          <button
            onClick={() => handlePageChange(Math.max(1, page - 1))}
            disabled={page <= 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages} ({total} articles)
          </span>

          <button
            onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
            disabled={page >= totalPages}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function BlogListingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-pulse">
          <div className="h-4 bg-muted rounded w-36 mb-6" />
          <div className="h-12 bg-muted rounded-lg w-72 mb-4" />
          <div className="h-6 bg-muted rounded w-96 mb-14" />
          <div className="h-12 bg-muted/60 rounded-xl w-full mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-2xl border border-border bg-card flex flex-col overflow-hidden animate-pulse"
              >
                <div className="aspect-video w-full bg-muted" />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="h-5 w-24 bg-muted rounded-full mb-3" />
                    <div className="space-y-2 mb-3">
                      <div className="h-6 bg-muted rounded-md w-11/12" />
                      <div className="h-6 bg-muted rounded-md w-3/4" />
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="h-4 bg-muted/70 rounded w-full" />
                      <div className="h-4 bg-muted/70 rounded w-5/6" />
                      <div className="h-4 bg-muted/70 rounded w-2/3" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div className="h-4 bg-muted/80 rounded w-24" />
                    <div className="h-4 bg-muted/80 rounded w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      }
    >
      <BlogListingContent />
    </Suspense>
  );
}
