import Link from "next/link";
import React from "react";
import { blogPosts } from "@/data/blogPosts";
import FadeUp from "./FadeUp";



const BlogCardsSection = () => {
  return (
    <FadeUp>
    <section className="py-20 bg-[#faf8f5]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#604f71] mb-4">
            Latest Articles
          </h2>
          <p className="text-[#807094] max-w-xl mx-auto">
            Thoughtful insights and practical reflections to support your mental
            and emotional well-being.
          </p>
        </div>

        {/* Blog cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200
              transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Image */}
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-56 object-cover"
              />
             

               {/* Content */}
              <div className="p-6">
                <span className="inline-block text-xs uppercase tracking-wide
                  text-gray-600 mb-1">
                  {post.category}
                </span>
                 <p className="text-xs text-gray-400 mb-3">
    {post.date}
  </p>

                <h3 className="text-xl font-medium text-gray-900 mb-3">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {post.excerpt}
                </p>

               <Link
  href={`/blog/${post.id}`}
  className="text-sm font-medium text-gray-900
  underline underline-offset-4 hover:text-gray-700"
>
  Read More →
</Link>

              </div>
            </div>

            
          ))}
        </div>

      </div>
    </section>
    </FadeUp>
  );
};

export default BlogCardsSection;
