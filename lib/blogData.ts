import { getWixClient, formatWixImageUrl, richContentToHtml } from "@/lib/wixClient";
import type { BlogPost } from "@/data/blogPosts";

export async function getAllPostsFromWix(): Promise<BlogPost[]> {
  try {
    const client = getWixClient();
    const [postsRes, catsRes, tagsRes] = await Promise.all([
      client.posts.queryPosts().find(),
      client.categories.queryCategories().find().catch(() => ({ items: [] })),
      client.tags.queryTags().find().catch(() => ({ items: [] })),
    ]);

    const catMap = new Map<string, string>();
    catsRes.items?.forEach((c) => {
      if (c._id && c.label) catMap.set(c._id, c.label);
    });

    const tagMap = new Map<string, string>();
    tagsRes.items?.forEach((t) => {
      if (t._id && t.label) tagMap.set(t._id, t.label);
    });

    if (postsRes.items && postsRes.items.length > 0) {
      const wixPosts: BlogPost[] = postsRes.items.map((p) => {
        const catName =
          p.categoryIds && p.categoryIds.length > 0
            ? catMap.get(p.categoryIds[0]) || "General"
            : "General";

        const postTags = (p.tagIds || [])
          .map((id) => tagMap.get(id))
          .filter((t): t is string => Boolean(t));

        const image = formatWixImageUrl(p.media?.wixMedia?.image);

        return {
          slug: p.slug || p._id || "",
          title: p.title || "Untitled Post",
          excerpt: p.excerpt || "",
          content: "",
          date: p.firstPublishedDate
            ? new Date(p.firstPublishedDate).toISOString().split("T")[0]
            : new Date().toISOString().split("T")[0],
          author: "WalnutAI Team",
          authorTitle: "Engineering & QA",
          authorLinkedin: "",
          image: image || "",
          category: catName,
          tags: postTags,
          faqs: [],
          seoTitle: p.title || "",
          metaDescription: p.excerpt || "",
          relatedLinks: [],
        };
      });

      return wixPosts.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }
    return [];
  } catch (error) {
    console.error("Failed to fetch posts from Wix Headless:", error);
    return [];
  }
}

export async function getPostBySlugFromWix(
  slug: string
): Promise<BlogPost | undefined> {
  try {
    const client = getWixClient();
    const query = await client.posts
      .queryPosts()
      .eq("slug", slug)
      .find();

    const postItem = query.items?.[0];

    if (postItem && postItem._id) {
      const fullPost = await client.posts.getPost(postItem._id, {
        fieldsets: ["RICH_CONTENT", "URL"],
      });

      const htmlContent = richContentToHtml(fullPost.richContent);
      const image = formatWixImageUrl(fullPost.media?.wixMedia?.image);

      return {
        slug: fullPost.slug || slug,
        title: fullPost.title || "Untitled",
        excerpt: fullPost.excerpt || "",
        content: htmlContent || `<p>${fullPost.excerpt || ""}</p>`,
        date: fullPost.firstPublishedDate
          ? new Date(fullPost.firstPublishedDate).toISOString().split("T")[0]
          : new Date().toISOString().split("T")[0],
        author: "WalnutAI Team",
        authorTitle: "Engineering & QA",
        authorLinkedin: "",
        image: image || "",
        category: "General",
        tags: [],
        faqs: [],
        seoTitle: fullPost.title || "",
        metaDescription: fullPost.excerpt || "",
        relatedLinks: [],
      };
    }
  } catch (error) {
    console.error("Failed to fetch post by slug from Wix:", error);
  }

  return undefined;
}

export async function getAllSlugsFromWix(): Promise<string[]> {
  try {
    const client = getWixClient();
    const res = await client.posts.queryPosts().find();
    return (res.items || [])
      .map((p) => p.slug)
      .filter((s): s is string => Boolean(s));
  } catch (error) {
    console.error("Failed to fetch slugs from Wix:", error);
    return [];
  }
}
