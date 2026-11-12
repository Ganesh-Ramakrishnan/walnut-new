import { notFound } from "next/navigation";
import {
  getPostBySlugFromWix,
  getAllSlugsFromWix,
  getAllPostsFromWix,
} from "@/lib/blogData";
import BlogPostContent from "@/components/BlogPostContent";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllSlugsFromWix();
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPostBySlugFromWix(slug),
    getAllPostsFromWix(),
  ]);

  if (!post) {
    notFound();
  }

  // Filter related posts (exclude current, prioritize same category/tags)
  const otherPosts = allPosts.filter((p) => p.slug !== post.slug);
  const sameCategory = otherPosts.filter((p) => p.category === post.category);
  const remaining = otherPosts.filter((p) => p.category !== post.category);
  const relatedPosts = [...sameCategory, ...remaining].slice(0, 3);

  return <BlogPostContent post={post} relatedPosts={relatedPosts} />;
}
