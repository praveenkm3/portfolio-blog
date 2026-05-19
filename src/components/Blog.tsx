import { useState } from "react";

interface BlogType {
  id: number;
  title: string;
  content: string;
}

function Blog() {
  const [blogs, setBlogs] = useState<BlogType[]>([
    {
      id: 1,
      title: "hi all",
      content: "welcome to comments",
    },
  ]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // set editId to know which blog is edited
  const [editId, setEditId] = useState<number | null>(null);

  function addBlog() {
    if (title == "" || content == "") {
      return;
    }

    // update
    if (editId !== null) {
      const updatedBlogs = blogs.map((blog) =>
        blog.id === editId ? { ...blog, title: title, content: content } : blog,
      );

      setBlogs(updatedBlogs);
      setEditId(null);
    }
    // add
    else {
      const newBlog: BlogType = {
        id: Date.now(),
        title: title,
        content: content,
      };

      setBlogs([...blogs, newBlog]);
    }

    setTitle("");
    setContent("");
  }

  function deleteBlog(id: number) {
    setBlogs(blogs.filter((blog) => blog.id !== id));
  }

  function editBlog(id: number) {
    const currBlog = blogs.find((blog) => blog.id === id);

    if (currBlog) {
      setTitle(currBlog.title);
      setContent(currBlog.content);
      setEditId(id);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-8"> 
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-xl font-bold text-gray-800">
            {editId !== null ? "Edit Blog" : "Add Blog"}
          </h2>

          <input
            type="text"
            placeholder="Enter Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <textarea
            placeholder="Enter Blog Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border p-2 rounded h-28"
          />

          <button
            onClick={addBlog}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            {editId !== null ? "Update Blog" : "Add Blog"}
          </button>
        </div>

        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {blog.title}
              </h3>

              <p className="text-gray-600 mt-2 text-sm">{blog.content}</p>

              <div className="flex gap-4 mt-3">
                {(editId ===null ? 
                <button
                  onClick={() => deleteBlog(blog.id)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Delete
                </button>
                :<div></div>)}

                <button
                  onClick={() => editBlog(blog.id)}
                  className="text-blue-500 text-sm hover:underline"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blog;
