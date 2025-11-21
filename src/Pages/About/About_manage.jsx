import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

// ------------------ Dummy Product Data ------------------
const dummyProducts = [
  {
    id: "1",
    title: "Premium Shoes",
    description: "High quality running shoes.",
    image: "https://via.placeholder.com/120",
  },
  {
    id: "2",
    title: "Smart Watch",
    description: "Latest smart watch with health tracking.",
    image: "https://via.placeholder.com/120",
  },
];

export default function About_manage() {
  const [products, setProducts] = useState(dummyProducts);

  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  // ------------------ Open Modal For Add/Edit ------------------
  const openModal = (product = null) => {
    setEditProduct(product);

    if (product) {
      setTitle(product.title);
      setDesc(product.description);
      setImage(product.image);
      setImagePreview(product.image);
    } else {
      setTitle("");
      setDesc("");
      setImage("");
      setImagePreview(null);
    }

    setModalOpen(true);
  };

  // ------------------ Handle Image Upload ------------------
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);

    setImage(file);
  };

  // ------------------ Add / Update Product ------------------
  const saveProduct = () => {
    if (!title || !desc || !imagePreview) {
      alert("Please fill all fields.");
      return;
    }

    if (editProduct) {
      // Update Product
      setProducts(
        products.map((prod) =>
          prod.id === editProduct.id
            ? { ...prod, title, description: desc, image: imagePreview }
            : prod
        )
      );
    } else {
      // Add New Product
      const newProduct = {
        id: Date.now().toString(),
        title,
        description: desc,
        image: imagePreview,
      };
      setProducts([...products, newProduct]);
    }

    setModalOpen(false);
  };

  // ------------------ Delete Product ------------------
  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Products</h2>

        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      {/* ------------------ PRODUCT TABLE ------------------ */}
      <table className="w-full border rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod) => (
            <tr key={prod.id} className="hover:bg-gray-50">
              <td className="p-2 border">
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="h-16 w-16 object-cover rounded"
                />
              </td>
              <td className="p-2 border">{prod.title}</td>
              <td className="p-2 border">{prod.description}</td>

              <td className="p-2 border flex gap-2">
                <button
                  onClick={() => openModal(prod)}
                  className="p-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  <Pencil size={16} />
                </button>

                <button
                  onClick={() => deleteProduct(prod.id)}
                  className="p-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ------------------ MODAL ------------------ */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">

            <h2 className="text-xl font-bold mb-4">
              {editProduct ? "Edit Product" : "Add Product"}
            </h2>

            {/* Image Upload */}
            <label className="block mb-3">
              <p className="font-medium mb-1">Product Image</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mb-2"
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-24 w-24 object-cover rounded mt-2"
                />
              )}
            </label>

            {/* Title */}
            <label className="block mb-3">
              <p className="font-medium mb-1">Title</p>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </label>

            {/* Description */}
            <label className="block mb-3">
              <p className="font-medium mb-1">Description</p>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full p-2 border rounded"
                rows="3"
              ></textarea>
            </label>

            <div className="flex gap-2 mt-4">
              <button
                onClick={saveProduct}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Save
              </button>

              <button
                onClick={() => setModalOpen(false)}
                className="w-full bg-gray-700 text-white py-2 rounded hover:bg-black"
              >
                Cancel
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
