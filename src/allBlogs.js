import React, { useEffect, useState } from "react";
import sanityClient from "./sanity";
import Header from "./component/Navbar";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import BlogCard from "./component/BlogCard";
import BlogCardSkeleton from "./component/BlogCardSkeleton";

const AllBlogs = () => {
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    sanityClient
      .fetch(
        `*[_type == "post"] | order(publishedAt desc) {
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
    <div>
      <Header />
      <section className="relative min-h-[34vh] md:min-h-[40vh] mx-[16px] md:mx-[30px] mt-[16px] rounded-3xl overflow-hidden bg-gradient-to-br from-brand-blue-deep via-brand-blue-deep to-brand-magenta-deep flex flex-col justify-center px-[24px] md:px-[60px] py-[40px]">
        <div className="mb-5">
          <Chip>From The Blog</Chip>
        </div>
        <h1 className="font-display text-white text-[32px] md:text-[48px] leading-[1.1] mb-3">
          Latest Insights &amp; Stories
        </h1>
        <p className="text-gray-300 text-[15px] md:text-[17px] max-w-[55ch]">
          News and updates from the Oncology Medical Foundation.
        </p>
      </section>

      <section className="py-[60px] md:py-[80px] px-[16px] md:px-[30px] lg:px-[80px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1180px] mx-auto">
          {blogs === null
            ? Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)
            : blogs.length === 0
            ? (
                <p className="col-span-full text-center text-gray-500">
                  No posts yet — check back soon.
                </p>
              )
            : blogs.map((blog) => <BlogCard key={blog.slug.current} blog={blog} />)}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AllBlogs;
