import type { Metadata } from "next";
import { getPostBySlugFromWix } from "@/lib/blogData";
import { cdnUrl } from "@/lib/cdn";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.walnutai.ai";

interface BlogPostLayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlugFromWix(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const seoT = post.seoTitle || post.title;
  const seoD = post.metaDescription || post.excerpt;

  return {
    title: seoT,
    description: seoD,
    keywords: post.tags,
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      title: seoT,
      description: seoD,
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: "WalnutAI",
      images: [
        {
          url: cdnUrl(post.image),
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: seoT,
      description: seoD,
      images: [cdnUrl(post.image)],
    },
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostLayout({
  children,
  params,
}: BlogPostLayoutProps) {
  const { slug } = await params;
  const post = await getPostBySlugFromWix(slug);

  const hasFaqs = post?.faqs && post.faqs.length > 0;

  const faqSchema = hasFaqs
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post!.faqs!.map(
          (faq: { question: string; answer: string }) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          }),
        ),
      }
    : null;

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {children}
    </>
  );
}
