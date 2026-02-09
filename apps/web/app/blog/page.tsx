import { getAllPosts } from "@/lib/mdx";
import { BlogList } from "../components/BlogList";

export const metadata = {
  title: "All Posts - Stuff We Made",
  description: "All blog posts about DIY projects and crafts",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return <BlogList posts={posts} />;
}
  