// // import { useEffect, useState } from "react";
// // import axios from "axios";

// export default function Contact() {
//   // const [messages, setMessages] = useState([]);

//   // useEffect(() => {
//   //   fetchMessages();
//   // }, []);

//   // const fetchMessages = async () => {
//   //   const res = await axios.get("http://localhost:5000/api/contact/all");
//   //   setMessages(res.data.messages);
//   // };

//   return (
//     <div className="p-5">
//       <h2 className="text-xl font-bold mb-3">Contact Messages</h2>

//       <table className="min-w-full border">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="p-2 border">Name</th>
//             <th className="p-2 border">Email</th>
//             <th className="p-2 border">Phone</th>
//             <th className="p-2 border">Message</th>
//             <th className="p-2 border">Date</th>
//           </tr>
//         </thead>

//         <tbody>
//           {/* {messages.map((msg) => ( */}
//           {((msg) => (
//             <tr key={msg._id}>
//               <td className="p-2 border">{msg.name}</td>
//               <td className="p-2 border">{msg.email}</td>
//               <td className="p-2 border">{msg.phone}</td>
//               <td className="p-2 border">{msg.message}</td>
//               <td className="p-2 border">{new Date(msg.createdAt).toLocaleString()}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }



import { useState } from "react";

// ---------------------- DUMMY CONTACT DATA ----------------------
const dummyMessages = [
  {
    _id: "1",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    message: "I want to know about your services.",
    createdAt: "2025-02-10T10:20:00",
  },
  {
    _id: "2",
    name: "Aisha Khan",
    email: "aisha@gmail.com",
    phone: "9988776655",
    message: "Please contact me for collaboration.",
    createdAt: "2025-02-11T15:45:00",
  },
  {
    _id: "3",
    name: "Mehran",
    email: "mehran@example.com",
    phone: "9090909090",
    message: "I need support for login issue.",
    createdAt: "2025-02-12T09:30:00",
  },
];

export default function Contact() {
  const [messages, setMessages] = useState(dummyMessages);
  const [search, setSearch] = useState("");
  const [selectedMsg, setSelectedMsg] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const messagesPerPage = 5;

  // Search filter
  const filteredMessages = messages.filter(
    (msg) =>
      msg.name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      msg.phone.includes(search)
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredMessages.length / messagesPerPage);
  const currentMessages = filteredMessages.slice(
    (currentPage - 1) * messagesPerPage,
    currentPage * messagesPerPage
  );

  // Delete message
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      setMessages(messages.filter((msg) => msg._id !== id));
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">Contact Messages</h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search by name, email or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />

      {/* Table */}
      <table className="w-full border rounded overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Message</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentMessages.map((msg) => (
            <tr key={msg._id} className="hover:bg-gray-50">
              <td className="p-2 border">{msg.name}</td>
              <td className="p-2 border">{msg.email}</td>
              <td className="p-2 border">{msg.phone}</td>
              <td className="p-2 border truncate max-w-[250px]">
                {msg.message}
              </td>

              <td className="p-2 border flex gap-2">
                {/* View Button */}
                <button
                  onClick={() => setSelectedMsg(msg)}
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  View
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(msg._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {currentMessages.length === 0 && (
            <tr>
              <td
                className="p-3 text-center text-gray-500 border"
                colSpan="5"
              >
                No messages found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-center mt-4 gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="px-3 py-1">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* ---------------------- VIEW MODAL ---------------------- */}
      {selectedMsg && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-3">Message Details</h2>

            <p><strong>Name:</strong> {selectedMsg.name}</p>
            <p><strong>Email:</strong> {selectedMsg.email}</p>
            <p><strong>Phone:</strong> {selectedMsg.phone}</p>
            <p className="mt-2"><strong>Message:</strong></p>
            <p className="bg-gray-100 p-2 rounded">{selectedMsg.message}</p>

            <p className="mt-2 text-sm text-gray-500">
              <strong>Date:</strong>{" "}
              {new Date(selectedMsg.createdAt).toLocaleString()}
            </p>

            <button
              onClick={() => setSelectedMsg(null)}
              className="mt-4 w-full bg-gray-800 text-white py-2 rounded hover:bg-black"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
