import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IFAQ {
  question: string;
  answer: string;
}

export interface IRelatedLink {
  label: string;
  href: string;
}

export interface IBlog extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  authorTitle: string;
  authorLinkedin: string;
  image: string;
  category: string;
  tags: string[];
  faqs: IFAQ[];
  seoTitle: string;
  metaDescription: string;
  relatedLinks: IRelatedLink[];
  published: boolean;
  publishAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const FAQSchema = new Schema<IFAQ>(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const RelatedLinkSchema = new Schema<IRelatedLink>(
  {
    label: { type: String, required: true },
    href: { type: String, required: true },
  },
  { _id: false }
);

const BlogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    date: { type: String, required: true },
    author: { type: String, default: "WalnutAI Team" },
    authorTitle: { type: String, default: "" },
    authorLinkedin: { type: String, default: "" },
    image: { type: String, default: "" },
    category: { type: String, required: true },
    tags: { type: [String], default: [] },
    faqs: { type: [FAQSchema], default: [] },
    seoTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    relatedLinks: { type: [RelatedLinkSchema], default: [] },
    published: { type: Boolean, default: true },
    publishAt: { type: Date },
  },
  { timestamps: true }
);

const Blog: Model<IBlog> =
  (mongoose.models && mongoose.models.Blog) ||
  mongoose.model<IBlog>("Blog", BlogSchema);

export default Blog;

