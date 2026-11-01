import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/data/blogPosts";
import { cdnUrl } from "@/lib/cdn";
import { Calendar, User, ArrowLeft, Tag } from "lucide-react";
import { BlogBreadcrumbs } from "@/components/BlogBreadcrumbs";

interface BlogPostContentProps {
  post: BlogPost;
}

export default function BlogPostContent({ post }: BlogPostContentProps) {
  const imageUrl = cdnUrl(post.image);

  return (
    <article className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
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

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
          {post.title}
        </h1>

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
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-12 border border-border bg-muted">
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-neutral dark:prose-invert max-w-none mb-12"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {post.faqs && post.faqs.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border">
          <h2 className="text-2xl font-bold mb-6 text-foreground">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {post.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-border bg-card"
              >
                <h3 className="font-semibold text-foreground mb-1">
                  {faq.question}
                </h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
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
          <ul className="list-disc pl-5 space-y-1 text-sm text-primary">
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
    </article>
  );
}
