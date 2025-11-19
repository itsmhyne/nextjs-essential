import { Posts } from "@/app/types/Posts";

export default async function DetailPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getDetailPost(slug);

  return (
    <>
      <h1>{post.title}</h1>
      <article>{post.content}</article>
    </>
  );
}

// function
async function getDetailPost(slug: string): Promise<Posts> {
  const res = await fetch(`http://localhost:3001/posts/?slug=` + slug);
  const [post] = await res.json();
  return post;
}
