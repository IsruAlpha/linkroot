import { BlogsSection } from "@/components/blogs-section";

export default function DashboardBlogPage() {
	return (
		<div className="mx-auto w-full max-w-5xl">
			<BlogsSection basePath="/dashboard/blog" showBackLink={false} />
		</div>
	);
}
