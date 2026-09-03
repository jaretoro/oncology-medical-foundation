import React from "react";

// Placeholder card shown while posts are loading, matching BlogCard's
// shape so the layout doesn't jump once real content arrives.
const BlogCardSkeleton = () => (
  <div className="bg-white rounded-3xl ring-1 ring-black/5 overflow-hidden animate-pulse">
    <div className="h-[170px] w-full bg-slate-100" />
    <div className="p-6">
      <div className="h-4 w-3/4 bg-slate-100 rounded mb-3" />
      <div className="h-3 w-full bg-slate-100 rounded mb-2" />
      <div className="h-3 w-2/3 bg-slate-100 rounded mb-5" />
      <div className="h-3 w-20 bg-slate-100 rounded" />
    </div>
  </div>
);

export default BlogCardSkeleton;
