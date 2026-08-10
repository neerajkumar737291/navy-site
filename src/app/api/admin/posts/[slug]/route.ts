import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, isValidSessionToken } from "@/lib/adminAuth";
import { deletePost, updatePost } from "@/lib/posts";

export const runtime = "nodejs";

async function requireAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  return isValidSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

const EDITABLE_FIELDS = [
  "title",
  "excerpt",
  "content",
  "category",
  "coverImage",
  "seoTitle",
  "seoDescription",
  "published",
] as const;

export async function PUT(request: Request, ctx: RouteContext<"/api/admin/posts/[slug]">) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await ctx.params;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  for (const field of EDITABLE_FIELDS) {
    if (field in body) updates[field] = body[field];
  }
  if (Array.isArray(body.tags)) {
    updates.tags = body.tags.map(String).map((t: string) => t.trim()).filter(Boolean);
  }

  const post = await updatePost(slug, updates);
  if (!post) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function DELETE(_request: Request, ctx: RouteContext<"/api/admin/posts/[slug]">) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await ctx.params;
  const ok = await deletePost(slug);
  if (!ok) {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
