import React from "react";
import { Link } from "react-router-dom";

const BlogsCard = ({ image, title, description, author, date }) => {
  return (
    <Link
      to={`/blogs/${title}`}
      onClick={window.scrollTo(0, 0)}
      state={{ image, title, description, author, date }}
    >
      <div
        className="p-4 shadow-lg transition-all duration-500 hover:shadow-xl
      dark:bg-slate-950 dark:text-white"
      >
        <div className="overflow-hidden">
          <img
            src={image}
            alt="No Image"
            className="mx-auto h-75 w-full object-cover transition duration-700
          hover:skew-x-1 hover:scale-110"
          />
        </div>
        <div className="flex justify-between pt-2 text-slate-600">
          <p>{date}</p>
          <p>By {author}</p>
        </div>
        <div className="space-y-2 py-3">
          <h1 className="line-clamp-1 font-bold">{title}</h1>
          <p className="line-clamp-3">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default BlogsCard;
