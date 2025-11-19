import { Posts } from "@/app/types/Posts";
import Link from "next/link";

async function getPost(): Promise<Posts[]> {
  const res = await fetch("http://localhost:3001/posts");
  const posts = await res.json();

  return posts;
}

export default async function postPage() {
  const posts = await getPost();
  return (
    <>
      <h1>POst page</h1>

      {posts.map((post) => (
        <article key={post.id}>
          <Link href={`/post/${post.slug}`}>{post.title}</Link>
          <p>{post.content}</p>
        </article>
      ))}
    </>
  );
}
