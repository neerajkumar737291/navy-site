import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidSessionToken } from "@/lib/adminAuth";
import { createPost, getAllPosts, slugify } from "@/lib/posts";

export const runtime = "nodejs";

// Proxy already gates /api/admin/*, but Route Handlers are independent
// entry points, so authentication is re-checked here as well.
async function requireAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  return isValidSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

export async function GET() {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ posts: await getAllPosts() });
}

export async function POST(request: Request) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";

  if (!title || !content) {
    return NextResponse.json({ error: "Title and content are required." }, { status: 400 });
  }

  const post = await createPost({
    title,
    content,
    excerpt: (typeof body.excerpt === "string" && body.excerpt.trim()) || content.slice(0, 160),
    category: (typeof body.category === "string" && body.category.trim()) || "General",
    coverImage: typeof body.coverImage === "string" ? body.coverImage.trim() : "",
    tags: Array.isArray(body.tags)
      ? body.tags.map(String).map((t: string) => t.trim()).filter(Boolean)
      : [],
    seoTitle: typeof body.seoTitle === "string" ? body.seoTitle.trim() || undefined : undefined,
    seoDescription:
      typeof body.seoDescription === "string" ? body.seoDescription.trim() || undefined : undefined,
    published: body.published !== false,
    slug: typeof body.slug === "string" && body.slug.trim() ? slugify(body.slug) : undefined,
  });

  return NextResponse.json({ post }, { status: 201 });
}
