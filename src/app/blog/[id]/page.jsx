// app/blog/[id]/page.jsx
import Link from "next/link";
import React from "react";
import { blogPosts } from "@/data/blogPosts";
import FadeUp from "@/components/FadeUp";


export default async function BlogDetailsPage({ params }) {
  const { id } = await params; 

   const postIndex = blogPosts.findIndex((item) => item.id === Number(id));

  if (postIndex === -1) {
    return <div className="p-10 text-center">Post not found</div>;
  }

  const post = blogPosts[postIndex];
  const prevPost = blogPosts[postIndex - 1] || null;
  const nextPost = blogPosts[postIndex + 1] || null;

  return (
    <FadeUp>
     <section className="w-full mx-auto bg-red-100 px-6 py-22">
    <div className="max-w-6xl mx-auto px-6">
        {/* Image */}
    <img
                src={post.image}
                alt={post.title}
                className="w-60 mx-auto mb-6 rounded-2xl h-50 object-cover"
              />


      {/* Title & Date */}
      <h1 className="text-4xl font-semibold mb-2 text-center text-[#604f71] ">{post.title}</h1>
      <p className=" text-sm mb-6 text-[#807094]">{post.date}</p>

      {/* Content */}
      <p className="text-[#807094] leading-relaxed mb-10">{post.content}</p>

      {/* Previous / Next Buttons */}
      <div className="flex justify-between font-semibold text-md">
        {prevPost ? (
          <Link
            href={`/blog/${prevPost.id}`}
            className="px-4 py-2 text-[#807094]"
          >
            ← {prevPost.title}
          </Link>
        ) : <div />}

        {nextPost ? (
          <Link
            href={`/blog/${nextPost.id}`}
            className="px-4 py-2 text-[#807094]"
          >
            {nextPost.title} →
          </Link>
        ) : <div />}
      </div>
    </div>

    </section>
    </FadeUp>
  );
}

