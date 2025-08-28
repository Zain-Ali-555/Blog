import { useEffect, useState } from "react";
import { database } from "./firebase";
import { ref, set, onValue, push } from "firebase/database";
import Blog from "./components/Blog";

const App = () => {
  const [blogDets, setBlogDets] = useState({
    username: "",
    title: "",
    description: "",
  });
  const [blogsArray, setBlogsArray] = useState([]);

  // ✅ Fetch blogs in realtime
  useEffect(() => {
    const blogsRef = ref(database, "blogs");
    onValue(blogsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setBlogsArray(Object.values(data));
      }
    });
  }, []);

  // ✅ Save blog
  const handleSave = () => {
    if (
      blogDets.username.trim() === "" ||
      blogDets.title.trim() === "" ||
      blogDets.description.trim() === ""
    ) {
      alert("Please enter all fields first.");
      return;
    }

    const blogsRef = ref(database, "blogs");
    const newBlogRef = push(blogsRef); // push → generate unique ID
    set(newBlogRef, blogDets);

    setBlogDets({ username: "", title: "", description: "" });
  };

  return (
    <div className="main fixed flex gap-2 bg-black text-white w-full h-screen p-5">
      <div className="border rounded w-1/3 h-full p-2">
        <h1 className="text-2xl font-bold mb-2">Blog Post</h1>
        <div className="createBlog flex flex-col gap-2">
          <input
            className="bg-zinc-600 outline-none px-2 py-1 rounded"
            type="text"
            placeholder="username"
            value={blogDets.username}
            onChange={(e) =>
              setBlogDets({ ...blogDets, username: e.target.value })
            }
          />
          <input
            className="bg-zinc-700 outline-none px-2 py-1 rounded"
            type="text"
            placeholder="title"
            value={blogDets.title}
            onChange={(e) =>
              setBlogDets({ ...blogDets, title: e.target.value })
            }
          />
          <textarea
            className="bg-zinc-800 outline-none px-2 py-1 rounded h-32 resize-none"
            placeholder="description"
            value={blogDets.description}
            onChange={(e) =>
              setBlogDets({ ...blogDets, description: e.target.value })
            }
          ></textarea>
          <button
            onClick={handleSave}
            className="bg-indigo-700 px-2 py-1 rounded cursor-pointer hover:bg-indigo-800"
          >
            Post Blog
          </button>
        </div>
      </div>

      <div className="blogList border w-full h-full rounded p-2 flex flex-col gap-2 overflow-auto">
        {blogsArray.length === 0 ? (
          <h5 className="flex w-full h-full text-2xl items-center justify-center">
            There is no Blogs created yet!
          </h5>
        ) : (
          blogsArray.map((blog, index) => (
            <Blog
              key={index}
              username={blog.username}
              title={blog.title}
              description={blog.description}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default App;
