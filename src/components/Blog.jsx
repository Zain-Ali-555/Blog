import { useMemo } from "react";
const Blog = ({ title, description, username }) => {
  const colors = [
    "text-red-400",
    "text-yellow-400",
    "text-green-400",
    "text-blue-400",
    "text-indigo-400",
    "text-purple-400",
    "text-pink-400",
    "text-teal-400",
  ];

  const randomColor = useMemo(
    () => colors[Math.floor(Math.random() * colors.length)],
    []
  );
  return (
    <div className="blog border-2 p-2 rounded overflow-auto max-h-1/4">
      <div className="top flex flex-col">
        <div className={`userName ${randomColor}`}>{username}</div>
        <h1 className="title font-bold text-2xl">{title}</h1>
      </div>
      <p className="description">{description}</p>
    </div>
  );
};

export default Blog;
