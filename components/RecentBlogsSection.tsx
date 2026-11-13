import Link from "next/link";
import Image from "next/image";
import { getAllPostsFromWix } from "@/lib/blogData";
import { cdnUrl } from "@/lib/cdn";
import { ArrowRight, Calendar, User, BookOpen } from "lucide-react";

export async function RecentBlogsSection() {
  const allPosts = await getAllPostsFromWix();
  const recentPosts = allPosts.slice(0, 3);

  if (recentPosts.length === 0) {
    return null;
  }

  return (
    <section className="py-20 px-4 sm:px-8 border-t border-border bg-muted/20">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-xs font-semibold text-orange-500 uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" /> Latest Insights
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              From Our Engineering & QA Blog
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-80 transition-opacity"
          >
            View all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post) => {
            const img = cdnUrl(post.image);
            return (
              <article
                key={post.slug}
                className="group rounded-2xl border border-border bg-card hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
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
                  <div className="aspect-video w-full bg-muted/50 flex items-center justify-center text-muted-foreground" />
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-500">
                        {post.category || "Engineering"}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-orange-500 transition-colors line-clamp-2 mb-2">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span>{post.author || "WalnutAI Team"}</span>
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
      </div>
    </section>
  );
}

