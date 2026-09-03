import React, { useEffect, useState } from "react";
import sanityClient from "./sanity";
import imageUrlFor from "./component/imageUrlFor";
import { useParams } from "react-router-dom";
import Header from "./component/Navbar";
import Footer from "./component/Footer";
import Chip from "./component/Chip";
import { PortableText } from "@portabletext/react";
import moment from "moment";

const Blog = () => {
  const formattedDate = (date) => moment(date).format("MMMM Do YYYY");

  const { slug } = useParams();
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    sanityClient
      .fetch(
        `*[_type == "post" && slug.current=="${slug}"]{
          title,
          slug,
          mainImage{ asset{ _ref } },
          publishedAt,
          body,
        }`
      )
      .then((data) => setBlogs(data))
      .catch(console.error);
  }, [slug]);

  return (
    <div>
      <Header />
      <div className="pb-20 px-[16px] md:px-[30px] lg:mx-[140px] md:mx-16">
        {blogs &&
          blogs.map((blog) => (
            <div key={blog.slug.current} className="max-w-[760px] mx-auto">
              <div className="flex justify-center mt-8 mb-5">
                <Chip>{formattedDate(blog.publishedAt)}</Chip>
              </div>
              <h1 className="font-display text-brand-ink text-[28px] md:text-[40px] text-center leading-[1.15] mb-8">
                {blog.title}
              </h1>
              <img
                src={imageUrlFor(blog.mainImage.asset._ref).url()}
                alt=""
                className="w-full h-[240px] md:h-[400px] object-cover rounded-3xl mb-10"
              />
              <div className="bg-white rounded-3xl ring-1 ring-black/5 p-6 md:p-10">
                <div className="prose max-w-none text-gray-600">
                  <PortableText value={blog.body} />
                </div>
              </div>
            </div>
          ))}
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
