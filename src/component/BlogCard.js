import React from "react";
import { Link } from "react-router-dom";
import { PortableText } from "@portabletext/react";
import imageUrlFor from "./imageUrlFor";

// One blog post preview: image, title, a short excerpt of the body, and
// a link into the full post. Shared by the home-page teaser and the
// full blog listing so both stay in sync.
const BlogCard = ({ blog }) => (
  <div className="bg-white rounded-3xl ring-1 ring-black/5 overflow-hidden flex flex-col h-full">
    <img
      src={imageUrlFor(blog.mainImage.asset._ref).url()}
      alt=""
      className="h-[170px] w-full object-cover"
    />
    <div className="p-6 flex flex-col flex-1">
      <h3 className="font-display text-brand-ink text-[19px] mb-2 line-clamp-2">
        {blog.title}
      </h3>
      <div className="prose prose-sm text-gray-500 text-[14px] line-clamp-3 mb-5 flex-1">
        <PortableText value={blog.body} />
      </div>
      <Link
        to={"/blog/" + blog.slug.current}
        className="inline-flex items-center gap-2 text-brand-magenta-dark text-[13px] font-semibold hover:underline"
      >
        Read more <span aria-hidden="true">→</span>
      </Link>
    </div>
  </div>
);

export default BlogCard;
