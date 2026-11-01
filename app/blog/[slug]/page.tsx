import { notFound } from "next/navigation";
import { getPostBySlugFromDB, getAllSlugsFromDB } from "@/lib/blogData";
import BlogPostContent from "@/components/BlogPostContent";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllSlugsFromDB();
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlugFromDB(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostContent post={post} />;
}
