import { promises as fs } from "fs";
import path from "path";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
  publishedAt: string;
  updatedAt: string;
};

type PostInput = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
  slug?: string;
};

const DATA_FILE = path.join(process.cwd(), "data", "posts.json");

async function readAll(): Promise<BlogPost[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as BlogPost[];
  } catch {
    return [];
  }
}

async function writeAll(posts: BlogPost[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(posts, null, 2), "utf-8");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "post";
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const posts = await readAll();
  return posts.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  return (await getAllPosts()).filter((post) => post.published);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return (await readAll()).find((post) => post.slug === slug);
}

export async function createPost(input: PostInput): Promise<BlogPost> {
  const posts = await readAll();
  const base = slugify(input.slug || input.title);
  let slug = base;
  let counter = 2;
  while (posts.some((post) => post.slug === slug)) {
    slug = `${base}-${counter++}`;
  }

  const now = new Date().toISOString();
  const post: BlogPost = {
    slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    category: input.category,
    coverImage: input.coverImage,
    tags: input.tags,
    seoTitle: input.seoTitle,
    seoDescription: input.seoDescription,
    published: input.published,
    publishedAt: now,
    updatedAt: now,
  };

  posts.push(post);
  await writeAll(posts);
  return post;
}

export async function updatePost(
  slug: string,
  updates: Partial<Omit<BlogPost, "slug" | "publishedAt" | "updatedAt">>
): Promise<BlogPost | null> {
  const posts = await readAll();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return null;

  posts[index] = { ...posts[index], ...updates, updatedAt: new Date().toISOString() };
  await writeAll(posts);
  return posts[index];
}

export async function deletePost(slug: string): Promise<boolean> {
  const posts = await readAll();
  const next = posts.filter((post) => post.slug !== slug);
  if (next.length === posts.length) return false;
  await writeAll(next);
  return true;
}
