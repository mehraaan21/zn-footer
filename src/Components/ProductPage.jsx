// import React, { useState } from "react";
// import { Pencil, Trash2, Plus, Search } from "lucide-react";
// import ProductModal from "../Pages/ProductModal";


// export default function ProductPage() {
//   const [products, setProducts] = useState([
//     {
//       id: "#A7F3D67",
//       name: "Smartphone",
//       category: "Electronics",
//       price: 699.99,
//       stock: 120,
//       sales: 5200,
//       image: "/images/phone.jpg",
//     },
//     {
//       id: "#B6E4F24",
//       name: "Laptop",
//       category: "Electronics",
//       price: 1299.99,
//       stock: 75,
//       sales: 4300,
//       image: "/images/laptop.jpg",
//     },
//   ]);

//   const [search, setSearch] = useState("");
//   const [modalOpen, setModalOpen] = useState(false);
//   const [editingProduct, setEditingProduct] = useState(null);

//   // 🔹 Open Add Product Modal
//   const openAddModal = () => {
//     setEditingProduct(null);
//     setModalOpen(true);
//   };

//   // 🔹 Open Edit Product Modal
//   const openEditModal = (product) => {
//     setEditingProduct(product);
//     setModalOpen(true);
//   };

//   // 🔹 Delete Product
//   const deleteProduct = (id) => {
//     setProducts(products.filter((p) => p.id !== id));
//   };

//   // 🔹 Save Product (Add / Edit)
//   const handleSave = (product) => {
//     if (editingProduct) {
//       // Update existing
//       setProducts(
//         products.map((p) => (p.id === editingProduct.id ? product : p))
//       );
//     } else {
//       // Add new
//       setProducts([...products, product]);
//     }
//     setModalOpen(false);
//   };

//   // 🔹 Filter Products
//   const filtered = products.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="p-6 bg-gray-900 min-h-screen text-white">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row items-center justify-between gap-4">
//         <h1 className="text-2xl font-bold">Product List</h1>

//         {/* Search */}
//         <div className="flex items-center bg-gray-800 px-3 py-2 rounded-lg w-full md:w-64">
//           <Search size={18} className="text-gray-400" />
//           <input
//             type="text"
//             placeholder="Search products..."
//             className="bg-transparent outline-none ml-2 w-full text-gray-300"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>

//         {/* Add Product */}
//         <button
//           onClick={openAddModal}
//           className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
//         >
//           <Plus size={18} /> Add Product
//         </button>
//       </div>

//       {/* Table */}
//       <div className="mt-6 overflow-x-auto">
//         <table className="w-full min-w-[800px]">
//           <thead>
//             <tr className="text-gray-400 text-sm border-b border-gray-700">
//               <th className="py-3 text-left">Name</th>
//               <th className="text-left">Product ID</th>
//               <th className="text-left">Category</th>
//               <th className="text-left">Price</th>
//               <th className="text-left">Stock</th>
//               <th className="text-left">Sales</th>
//               <th className="text-left">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filtered.map((product, index) => (
//               <tr key={index} className="border-b border-gray-800">
//                 <td className="py-3 flex items-center gap-3">
//                   <img
//                     src={product.image}
//                     alt=""
//                     className="w-10 h-10 rounded-full object-cover"
//                   />
//                   <span className="font-medium">{product.name}</span>
//                 </td>
//                 <td>{product.id}</td>
//                 <td>{product.category}</td>
//                 <td>${product.price}</td>
//                 <td>{product.stock}</td>
//                 <td>{product.sales}</td>
//                 <td>
//                   <div className="flex items-center gap-4">
//                     {/* Edit */}
//                     <Pencil
//                       size={20}
//                       className="text-blue-400 cursor-pointer hover:text-blue-500"
//                       onClick={() => openEditModal(product)}
//                     />

//                     {/* Delete */}
//                     <Trash2
//                       size={20}
//                       className="text-red-400 cursor-pointer hover:text-red-600"
//                       onClick={() => deleteProduct(product.id)}
//                     />
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal */}
//       {modalOpen && (
//         <ProductModal
//           onClose={() => setModalOpen(false)}
//           onSave={handleSave}
//           editing={editingProduct}
//         />
//       )}
//     </div>
//   );
// }
