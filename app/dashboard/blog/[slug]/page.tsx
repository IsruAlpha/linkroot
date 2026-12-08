import { notFound } from "next/navigation";
import { BlogPostView, isBlogPostSlug } from "@/components/blog-post-view";

export default async function DashboardBlogPostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	if (!isBlogPostSlug(slug)) notFound();

	return <BlogPostView slug={slug} />;
}
