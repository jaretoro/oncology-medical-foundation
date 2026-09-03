import React, { useEffect, useState } from "react";
import sanityClient from "../sanity";
import Chip from "./Chip";
import PillButton from "./PillButton";
import BlogCard from "./BlogCard";
import BlogCardSkeleton from "./BlogCardSkeleton";

const Blogs = () => {
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    sanityClient
      .fetch(
        `*[_type == "post"] | order(publishedAt desc) [0...3]{
          title,
          slug,
          mainImage{ asset{ _ref } },
          publishedAt,
          body,
        }`
      )
      .then((data) => setBlogs(data))
      .catch(console.error);
  }, []);

  return (
    <div className="px-[16px] md:px-[30px] lg:px-[80px] py-[60px] md:py-[90px]">
      <div className="flex justify-center mb-4">
        <Chip>From The Blog</Chip>
      </div>
      <h2 className="font-display text-brand-ink text-[26px] md:text-[38px] text-center mb-3">
        Latest Insights &amp; Stories
      </h2>
      <p className="text-gray-500 text-[14.5px] text-center max-w-[60ch] mx-auto mb-12 md:mb-16">
        News and updates from the Oncology Medical Foundation.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1180px] mx-auto mb-10">
        {blogs === null
          ? Array.from({ length: 3 }).map((_, i) => <BlogCardSkeleton key={i} />)
          : blogs.length === 0
          ? (
              <p className="col-span-full text-center text-gray-500">
                No posts yet — check back soon.
              </p>
            )
          : blogs.map((blog) => <BlogCard key={blog.slug.current} blog={blog} />)}
      </div>

      <div className="flex justify-center">
        <PillButton to="/allblog" variant="outline">
          View All Posts
        </PillButton>
      </div>
    </div>
  );
};

export default Blogs;
