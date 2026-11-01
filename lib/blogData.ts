import { connectDB } from "@/lib/mongodb";
import Blog, { type IBlog } from "@/models/Blog";
import { blogPosts, type BlogPost } from "@/data/blogPosts";

export function livePostFilter(now: Date = new Date()) {
  return {
    published: true,
    $or: [
      { publishAt: { $exists: false } },
      { publishAt: null },
      { publishAt: { $lte: now } },
    ],
  };
}

// Fetches all posts from MongoDB, falls back to static data if DB unavailable
export async function getAllPostsFromDB(): Promise<BlogPost[]> {
  if (!process.env.MONGODB_URI) {
    return [...blogPosts].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  try {
    await connectDB();
    const dbPosts = (await Blog.find(livePostFilter(), { content: 0, faqs: 0 })
      .sort({ date: -1 })
      .lean()) as unknown as (IBlog & { _id: unknown })[];

    if (dbPosts && dbPosts.length > 0) {
      return dbPosts.map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        content: p.content || "",
        date: p.date,
        author: p.author,
        authorTitle: p.authorTitle || "",
        authorLinkedin: p.authorLinkedin || "",
        image: p.image,
        category: p.category,
        tags: p.tags || [],
        faqs: p.faqs || [],
        seoTitle: p.seoTitle || "",
        metaDescription: p.metaDescription || "",
        relatedLinks: p.relatedLinks || [],
      }));
    }
  } catch (error) {
    console.error("Failed to fetch from MongoDB, using static data:", error);
  }

  return [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

// Fetches a single post by slug from MongoDB, falls back to static data
export async function getPostBySlugFromDB(slug: string): Promise<BlogPost | undefined> {
  if (!process.env.MONGODB_URI) {
    return blogPosts.find((p) => p.slug === slug);
  }

  try {
    await connectDB();
    const post = (await Blog.findOne({
      slug,
      ...livePostFilter(),
    }).lean()) as unknown as (IBlog & { _id: unknown }) | null;

    if (post) {
      return {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        date: post.date,
        author: post.author,
        authorTitle: post.authorTitle || "",
        authorLinkedin: post.authorLinkedin || "",
        image: post.image,
        category: post.category,
        tags: post.tags || [],
        faqs: post.faqs || [],
        seoTitle: post.seoTitle || "",
        metaDescription: post.metaDescription || "",
        relatedLinks: post.relatedLinks || [],
      };
    }
  } catch (error) {
    console.error("Failed to fetch from MongoDB, using static data:", error);
  }

  return blogPosts.find((p) => p.slug === slug);
}

export async function getAllSlugsFromDB(): Promise<string[]> {
  if (!process.env.MONGODB_URI) {
    return blogPosts.map((p) => p.slug);
  }

  try {
    await connectDB();
    const posts = (await Blog.find(livePostFilter(), { slug: 1, _id: 0 }).lean()) as unknown as {
      slug: string;
    }[];
    if (posts && posts.length > 0) return posts.map((p) => p.slug);
  } catch {
    // fallback below
  }
  return blogPosts.map((p) => p.slug);
}

