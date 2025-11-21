import React, { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";


export default function Service_manage() {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Austrilla",
      slug: "austrilla",
      description: "Travel blog about Austrilla city.",
      image: "https://via.placeholder.com/80",
    },
    {
      id: 2,
      title: "Mumbai",
      slug: "mumbai",
      description: "Discover Mumbai's culture and places.",
      image: "https://via.placeholder.com/80",
    },
    {
      id: 3,
      title: "BestDelhi",
      slug: "bestdelhi",
      description: "Exploring Delhi tourism and food.",
      image: "https://via.placeholder.com/80",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  // MODAL STATES
  const [modalOpen, setModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [formData, setFormData] = useState({
    id: null,
    title: "",
    slug: "",
    description: "",
    image: "",
    imagePreview: "",
  });

  const openAddModal = () => {
    setFormData({
      id: null,
      title: "",
      slug: "",
      description: "",
      image: "",
      imagePreview: "",
    });
    setModalOpen(true);
  };

  const openEditModal = (blog) => {
    setFormData({
      ...blog,
      imagePreview: blog.image,
    });
    setModalOpen(true);
  };

  const openViewModal = (blog) => {
    setFormData(blog);
    setViewModal(true);
  };

  const handleDelete = (id) => {
    setBlogs(blogs.filter((b) => b.id !== id));
    setDeleteConfirm(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({
        ...formData,
        image: file,
        imagePreview: reader.result,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const finalImage = formData.imagePreview;

    if (formData.id) {
      setBlogs(
        blogs.map((b) =>
          b.id === formData.id ? { ...formData, image: finalImage } : b
        )
      );
    } else {
      setBlogs([
        ...blogs,
        {
          ...formData,
          id: blogs.length + 1,
          image: finalImage,
        },
      ]);
    }

    setModalOpen(false);
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div className="p-6 bg-white rounded shadow-md">
      <div className="flex justify-between items-center mb-5 ">
        <h2 className="text-xl font-bold text-gray-700">Manage Blogs</h2>
        
        <div className="flex items-center  py-2 rounded-lg w-full md:w-64">
           <input size={18}
                  type="text"
                  placeholder="Search Title"
                  className="border p-2 rounded w-full bg-transparent outline text-gray-300"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
        </div>


        <button
          onClick={openAddModal}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          + Add New Blog
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">#</th>
              <th className="p-3 border">Image</th>
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Description</th>
              <th className="p-3 border text-center">Action</th>
            </tr>
          </thead>

          <tbody>

            {/* DATA ROWS */}
            {filteredBlogs.map((blog, index) => (
              <tr key={blog.id} className="hover:bg-gray-50">
                <td className="border p-3">{index + 1}</td>

                <td className="border p-3">
                  <img
                    src={blog.image}
                    alt="thumb"
                    className="w-12 h-12 rounded object-cover"
                  />
                </td>

                <td className="border p-3 font-medium">{blog.title}</td>

                <td className="border p-3 text-gray-600">{blog.description}</td>

                {/* <td className="border p-3 flex justify-center gap-2">
                  <button
                    onClick={() => openViewModal(blog)}
                    className="bg-teal-500 text-white px-3 py-1 rounded"
                  >
                    View
                  </button>
                  <button
                    onClick={() => openEditModal(blog)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(blog.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td> */}

                <td className="border p-3 flex justify-center gap-3">

                    {/* View */}
                    <button
                      onClick={() => openViewModal(blog)}
                      className="p-2 rounded-full bg-teal-100 hover:bg-teal-200 transition"
                      title="View"
                    >
                      <Eye className="w-5 h-5 text-teal-600" />
                    </button>

                    {/* Edit */}
                    <button
                      onClick={() => openEditModal(blog)}
                      className="p-2 rounded-full bg-yellow-100 hover:bg-yellow-200 transition"
                      title="Edit"
                    >
                      <Pencil className="w-5 h-5 text-yellow-600" />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => setDeleteConfirm(blog.id)}
                      className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[550px] mt-20">
            <h2 className="text-lg font-bold mb-2">
              {formData.id ? "Edit Blog" : "Add New Blog"}
            </h2>

            {/* IMAGE UPLOAD */}
            <div className="mb-3">
              <label className="font-medium">Upload Image</label>
              <input
                type="file"
                accept="image/*"
                className="w-full mt-1"
                onChange={handleImageUpload}
              />

              {formData.imagePreview && (
                <img
                  src={formData.imagePreview}
                  alt="preview"
                  className="w-24 h-24 rounded mt-3 object-cover border"
                />
              )}
            </div>

            {/* FORM FIELDS */}
            <input
              type="text"
              placeholder="Title"
              className="border p-2 rounded w-full mb-3"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Slug"
              className="border p-2 rounded w-full mb-3"
              value={formData.slug}
              onChange={(e) =>
                setFormData({ ...formData, slug: e.target.value })
              }
            />

            <textarea
              placeholder="Description"
              className="border p-2 rounded w-full mb-3"
              rows="3"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            ></textarea>

            <button
              onClick={handleSave}
              className="bg-blue-600 text-white w-full py-2 rounded mt-2"
            >
              Save
            </button>
            <button
              onClick={() => setModalOpen(false)}
              className="bg-gray-400 text-white w-full py-2 rounded mt-2"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {viewModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[400px]">
            <h2 className="text-lg font-bold mb-4">Blog Details</h2>

            <img
              src={formData.image}
              className="w-24 h-24 rounded mb-3 object-cover"
              alt=""
            />

            <p>
              <strong>Title:</strong> {formData.title}
            </p>
            <p>
              <strong>Slug:</strong> {formData.slug}
            </p>
            <p>
              <strong>Description:</strong> {formData.description}
            </p>

            <button
              onClick={() => setViewModal(false)}
              className="bg-blue-600 text-white w-full py-2 rounded mt-4"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-[350px]">
            <h2 className="text-lg font-bold text-red-600 mb-3">
              Delete Blog?
            </h2>

            <p className="mb-4">
              Are you sure you want to delete this blog? This action cannot be
              undone.
            </p>

            <button
              onClick={() => handleDelete(deleteConfirm)}
              className="bg-red-600 text-white w-full py-2 rounded mb-2"
            >
              Yes, Delete
            </button>

            <button
              onClick={() => setDeleteConfirm(null)}
              className="bg-gray-400 text-white w-full py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
