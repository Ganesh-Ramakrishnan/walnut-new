import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/data/blogPosts";
import { cdnUrl } from "@/lib/cdn";
import {
  Calendar,
  User,
  ArrowLeft,
  ArrowRight,
  Tag,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { BlogBreadcrumbs } from "@/components/BlogBreadcrumbs";
import { AnimatedHeading } from "@/components/AnimatedHeading";

interface BlogPostContentProps {
  post: BlogPost;
  relatedPosts?: BlogPost[];
}

export default function BlogPostContent({
  post,
  relatedPosts = [],
}: BlogPostContentProps) {
  const imageUrl = cdnUrl(post.image);

  return (
    <article className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <BlogBreadcrumbs title={post.title} />
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all articles
        </Link>
      </div>

      <header className="space-y-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
            {post.category}
          </span>
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2.5 py-0.5 rounded-full"
            >
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>

        <AnimatedHeading
          as="h1"
          className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground"
        >
          {post.title}
        </AnimatedHeading>

        <p className="text-lg text-muted-foreground leading-relaxed">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-6 text-sm text-muted-foreground pt-4 border-t border-border">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>
              {post.author}
              {post.authorTitle ? ` · ${post.authorTitle}` : ""}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.date}>{post.date}</time>
          </div>
        </div>
      </header>

      {imageUrl && (
        <div className="relative w-full rounded-2xl overflow-hidden mb-12 border border-border bg-muted/30 shadow-sm flex items-center justify-center">
          <Image
            src={imageUrl}
            alt={post.title}
            width={1200}
            height={630}
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="w-full h-auto max-h-[600px] object-contain rounded-2xl"
          />
        </div>
      )}

      {/* Blog Content with margins */}
      <section className="my-10 px-2 sm:px-4 md:px-6">
        <div
          className="blog-rich-content max-w-none text-foreground leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </section>

      {post.faqs && post.faqs.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border">
          <h2 className="text-2xl font-bold mb-6 text-foreground">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {post.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-border bg-card"
              >
                <h3 className="font-semibold text-foreground mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {post.relatedLinks && post.relatedLinks.length > 0 && (
        <section className="mt-8 pt-6 border-t border-border">
          <h3 className="text-lg font-semibold mb-3 text-foreground">
            Related Resources
          </h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-primary">
            {post.relatedLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related Posts Section */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                Related Articles
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Explore more deep-dives, benchmarks, and updates from WalnutAI.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
            >
              View all posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((related) => {
              const relImg = cdnUrl(related.image);
              return (
                <article
                  key={related.slug}
                  className="group rounded-2xl border border-border bg-card hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
                >
                  {relImg ? (
                    <Link
                      href={`/blog/${related.slug}`}
                      className="relative aspect-video w-full overflow-hidden bg-muted"
                    >
                      <Image
                        src={relImg}
                        alt={related.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                  ) : (
                    <div className="aspect-video w-full bg-muted/40 flex items-center justify-center text-muted-foreground">
                      <Tag className="w-8 h-8 opacity-40" />
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400">
                          {related.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-orange-500 transition-colors line-clamp-2 mb-2">
                        <Link href={`/blog/${related.slug}`}>
                          {related.title}
                        </Link>
                      </h3>

                      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                        {related.excerpt}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        <span>{related.author}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <time dateTime={related.date}>{related.date}</time>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
            >
              View all posts
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* CTA Section at End of Blog Post */}
      <section className="mt-12 relative overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-orange-500/10 via-card to-background p-8 sm:p-12 shadow-xl">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400 text-xs sm:text-sm font-semibold mb-5">
            <Sparkles className="w-4 h-4" />
            Supercharge Your Engineering Cycle
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Accelerate your SDLC with{" "}
            <span className="text-orange-500">WalnutAI</span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            Automate requirements breakdown, eliminate test backlogs, and
            empower your engineering team with autonomous AI workflows from day
            one.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link
              href="https://app.walnutai.ai/signup"
              className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-3.5 rounded-full bg-orange-500 text-white font-semibold text-base hover:bg-orange-600 hover:-translate-y-0.5 transition-all shadow-lg shadow-orange-500/25"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link
              href="https://www.youtube.com/@walnutai_ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-3.5 rounded-full bg-transparent border border-border text-foreground font-semibold text-base hover:bg-muted transition-colors"
            >
              Watch 2-min demo
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>14-day free trial</span>
            </div>
            <span className="hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>No credit card required</span>
            </div>
            <span className="hidden sm:inline">•</span>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
