"use client";

import dynamic from "next/dynamic";

/**
 * Each post is its own chunk: opening one only loads (and, in dev, only
 * compiles) that post instead of all four.
 */
const posts = {
	"linktree-alternatives": dynamic(() => import("@/app/blog/linktree-alternatives/page")),
	"ai-native": dynamic(() => import("@/app/blog/ai-native/page")),
	integrations: dynamic(() => import("@/app/blog/integrations/page")),
	privacy: dynamic(() => import("@/app/blog/privacy/page")),
} as const;

export type BlogPostSlug = keyof typeof posts;

export function isBlogPostSlug(slug: string): slug is BlogPostSlug {
	return slug in posts;
}

export function BlogPostView({ slug }: { slug: BlogPostSlug }) {
	const Post = posts[slug];
	return <Post />;
}
