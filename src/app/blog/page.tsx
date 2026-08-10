"use client";

import React, { useEffect, useState } from "react";
import styles from "./Blog.module.css";

type Post = {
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

type FormState = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  tags: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
};

const emptyForm: FormState = {
  title: "",
  excerpt: "",
  content: "",
  category: "",
  coverImage: "",
  tags: "",
  seoTitle: "",
  seoDescription: "",
  published: true,
};

export default function BlogAdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((d) => {
        setAuthed(!!d.authenticated);
        setAuthChecked(true);
        if (d.authenticated) loadPosts();
      });
  }, []);

  async function loadPosts() {
    const res = await fetch("/api/admin/posts");
    if (res.ok) {
      const data = await res.json();
      setPosts(data.posts);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });
    if (res.ok) {
      setAuthed(true);
      loadPosts();
    } else {
      const data = await res.json();
      setLoginError(data.error || "Login failed.");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setPosts([]);
  }

  function startEdit(post: Post) {
    setEditingSlug(post.slug);
    setForm({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      coverImage: post.coverImage,
      tags: post.tags.join(", "),
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      published: post.published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingSlug(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Saving...");

    const payload = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    const res = editingSlug
      ? await fetch(`/api/admin/posts/${editingSlug}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : await fetch("/api/admin/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    if (res.ok) {
      setStatus(editingSlug ? "Post updated." : "Post published.");
      resetForm();
      loadPosts();
    } else {
      const data = await res.json();
      setStatus(data.error || "Failed to save post.");
    }
  }

  async function handleDelete(slug: string) {
    if (!window.confirm("Delete this post permanently?")) return;
    const res = await fetch(`/api/admin/posts/${slug}`, { method: "DELETE" });
    if (res.ok) loadPosts();
  }

  if (!authChecked) {
    return <div className={styles.wrap}><p className={styles.loading}>Loading…</p></div>;
  }

  if (!authed) {
    return (
      <div className={styles.wrap}>
        <form className={styles.loginCard} onSubmit={handleLogin}>
          <h1>Admin Login</h1>
          <p className={styles.subtle}>Sign in to manage News & Insights content.</p>
          {loginError && <p className={styles.error}>{loginError}</p>}
          <input
            type="text"
            placeholder="Username"
            autoComplete="username"
            value={loginForm.username}
            onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            required
          />
          <button type="submit">Sign In</button>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.headerRow}>
        <h1>Content Manager</h1>
        <button className={styles.logoutBtn} onClick={handleLogout}>Log Out</button>
      </div>

      <form className={styles.postForm} onSubmit={handleSubmit}>
        <h2>{editingSlug ? `Editing: ${editingSlug}` : "New Post"}</h2>

        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <div className={styles.row2}>
          <input
            placeholder="Category (e.g. Sustainability)"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            placeholder="Cover image URL"
            value={form.coverImage}
            onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
          />
        </div>
        <textarea
          placeholder="Excerpt (shown on the News listing card)"
          rows={2}
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
        />
        <textarea
          placeholder="Full article content — leave a blank line between paragraphs"
          rows={10}
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />
        <input
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />
        <input
          placeholder="SEO title (optional — defaults to Title)"
          value={form.seoTitle}
          onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
        />
        <textarea
          placeholder="SEO meta description (optional — defaults to Excerpt)"
          rows={2}
          value={form.seoDescription}
          onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
        />
        <label className={styles.checkboxRow}>
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
          />
          Published (visible on the public News page)
        </label>

        <div className={styles.formActions}>
          <button type="submit">{editingSlug ? "Update Post" : "Publish Post"}</button>
          {editingSlug && (
            <button type="button" className={styles.cancelBtn} onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
        {status && <p className={styles.status}>{status}</p>}
      </form>

      <div className={styles.postList}>
        <h2>All Posts ({posts.length})</h2>
        {posts.length === 0 && <p className={styles.subtle}>No posts yet.</p>}
        {posts.map((post) => (
          <div key={post.slug} className={styles.postRow}>
            <div>
              <strong>{post.title}</strong>
              <span className={styles.meta}>
                {" "}
                — /news/{post.slug} — {post.published ? "Published" : "Draft"}
              </span>
            </div>
            <div className={styles.rowActions}>
              <button onClick={() => startEdit(post)}>Edit</button>
              <button className={styles.deleteBtn} onClick={() => handleDelete(post.slug)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
