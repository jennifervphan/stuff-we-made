import { getAllPosts } from "@/lib/mdx";
import { HomeContent } from "./components/HomeContent";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return <HomeContent posts={posts} />;
}
