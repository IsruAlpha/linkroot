import { BlogsSection } from "@/components/blogs-section";

export default function BlogPage() {
  return (
    <main className="relative mx-auto w-full max-w-5xl before:absolute before:inset-y-0 before:-left-px before:w-px before:bg-border after:absolute after:inset-y-0 after:-right-px after:w-px after:bg-border">
      <BlogsSection />
    </main>
  );
}
