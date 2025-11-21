// import { useState } from "react";

// // ---------------------- UPDATED DUMMY CONTACT DATA ----------------------
// const dummyMessages = [
//   {
//     _id: "1",
//     name: "Rahul Sharma",
//     email: "rahul@gmail.com",
//     phone: "9876543210",
//     jobTitle: "Frontend Developer",
//     message: "I want to know about your services.",
//     resumeName: "Rahul_Resume.pdf",
//     resume: "https://example.com/Rahul_Resume.pdf", // replace with backend link
//     createdAt: "2025-02-10T10:20:00",
//   },
//   {
//     _id: "2",
//     name: "Aisha Khan",
//     email: "aisha@gmail.com",
//     phone: "9988776655",
//     jobTitle: "UI/UX Designer",
//     message: "Please contact me for collaboration.",
//     resumeName: "Aisha_CV.docx",
//     resume: "https://example.com/Aisha_CV.docx",
//     createdAt: "2025-02-11T15:45:00",
//   },
//   {
//     _id: "3",
//     name: "Mehran",
//     email: "mehran@example.com",
//     phone: "9090909090",
//     jobTitle: "MERN Stack Developer",
//     message: "I need support for login issue.",
//     resumeName: "Mehran_Resume.doc",
//     resume: "https://example.com/Mehran_Resume.doc",
//     createdAt: "2025-02-12T09:30:00",
//   },
// ];

// export default function Career_List() {
//   const [messages, setMessages] = useState(dummyMessages);
//   const [search, setSearch] = useState("");
//   const [selectedMsg, setSelectedMsg] = useState(null);

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const messagesPerPage = 5;


// // post state
// const [jobModalOpen, setJobModalOpen] = useState(false);
// const [jobPosts, setJobPosts] = useState([]);
// const [newJob, setNewJob] = useState({
//   title: "",
//   location: "",
//   type: "",
//   description: "",
// });


//   // Search filter
//   const filteredMessages = messages.filter(
//     (msg) =>
//       msg.name.toLowerCase().includes(search.toLowerCase()) ||
//       msg.email.toLowerCase().includes(search.toLowerCase()) ||
//       msg.phone.includes(search) ||
//       msg.jobTitle.toLowerCase().includes(search.toLowerCase())
//   );

//   // Pagination logic
//   const totalPages = Math.ceil(filteredMessages.length / messagesPerPage);
//   const currentMessages = filteredMessages.slice(
//     (currentPage - 1) * messagesPerPage,
//     currentPage * messagesPerPage
//   );

//   // Delete message
//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete this message?")) {
//       setMessages(messages.filter((msg) => msg._id !== id));
//     }
//   };

//   return (
//     <div className="p-5">

//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-2xl font-bold">Career Applications</h2>

//               <button
//                 onClick={() => setJobModalOpen(true)}
//                 className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//               >
//                 + Post New Job
//               </button>
//             </div>

//             {jobModalOpen && (
//               <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5 ">
//                 <div className="bg-white p-6 rounded-lg w-full max-w-xl shadow-xl">

//                   <h2 className="text-xl font-bold mb-4">Post New Job</h2>

//                   <form
//                     onSubmit={(e) => {
//                       e.preventDefault();
//                       setJobPosts([...jobPosts, { ...newJob, id: Date.now() }]);
//                       setNewJob({ title: "", location: "", type: "", description: "" });
//                       setJobModalOpen(false);
//                     }}
//                   >
//                     {/* Job Title */}
//                     <label className="block mb-1 font-medium">Job Title</label>
//                     <input
//                       required
//                       type="text"
//                       value={newJob.title}
//                       onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
//                       className="w-full p-2 border rounded mb-3"
//                       placeholder="e.g. MERN Stack Developer"
//                     />

//                     {/* Location */}
//                     <label className="block mb-1 font-medium">Location</label>
//                     <input
//                       required
//                       type="text"
//                       value={newJob.location}
//                       onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
//                       className="w-full p-2 border rounded mb-3"
//                       placeholder="e.g. Mumbai, Remote"
//                     />

//                     {/* Job Type */}
//                     <label className="block mb-1 font-medium">Job Type</label>
//                     <select
//                       required
//                       value={newJob.type}
//                       onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
//                       className="w-full p-2 border rounded mb-3"
//                     >
//                       <option value="">Select Type</option>
//                       <option value="Full-Time">Full-Time</option>
//                       <option value="Part-Time">Part-Time</option>
//                       <option value="Internship">Internship</option>
//                       <option value="Contract">Contract</option>
//                     </select>

//                     {/* Description */}
//                     <label className="block mb-1 font-medium">Job Description</label>
//                     <textarea
//                       required
//                       value={newJob.description}
//                       onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
//                       className="w-full p-2 border rounded mb-3"
//                       placeholder="Write the job details..."
//                       rows={3}
//                     />

//                     <button
//                       type="submit"
//                       className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
//                     >
//                       Post Job
//                     </button>

//                     <button
//                       onClick={() => setJobModalOpen(false)}
//                       className="mt-3 w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
//                     >
//                       Cancel
//                     </button>
//                   </form>

//                 </div>
//               </div>
//             )}

// <div className="mt-10">
//   <h3 className="text-xl font-bold mb-3">Posted Jobs</h3>

//   {jobPosts.length === 0 && (
//     <p className="text-gray-600">No jobs posted yet.</p>
//   )}

//   <div className="grid gap-4 md:grid-cols-2">
//     {jobPosts.map((job) => (
//       <div key={job.id} className="p-4 border rounded shadow">
//         <h4 className="font-bold text-lg">{job.title}</h4>
//         <p className="text-gray-600">{job.location}</p>
//         <p className="text-sm">{job.type}</p>
//         <p className="mt-2">{job.description}</p>
//       </div>
//     ))}
//   </div>
// </div>






//       <h2 className="text-2xl font-bold mb-4">Contact Messages</h2>

//       {/* Search Bar */}
//       <input
//         type="text"
//         placeholder="Search by name, email, phone or job title..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="w-full p-2 border rounded mb-4"
//       />

//       {/* Table */}
//       <table className="w-full border rounded overflow-hidden">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="p-2 border">Name</th>
//             <th className="p-2 border">Email</th>
//             <th className="p-2 border">Phone</th>
//             <th className="p-2 border">Job Title</th>
//             <th className="p-2 border">Resume</th>
//             <th className="p-2 border">Message</th>
//             <th className="p-2 border">Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {currentMessages.map((msg) => (
//             <tr key={msg._id} className="hover:bg-gray-50">
//               <td className="p-2 border">{msg.name}</td>
//               <td className="p-2 border">{msg.email}</td>
//               <td className="p-2 border">{msg.phone}</td>
//               <td className="p-2 border">{msg.jobTitle}</td>

//               {/* Resume Download Button */}
//               <td className="p-2 border">
//                 <a
//                   href={msg.resume}
//                   download={msg.resumeName}
//                   className="text-blue-600 underline hover:text-blue-800"
//                 >
//                   {msg.resumeName}
//                 </a>
//               </td>

//               <td className="p-2 border truncate max-w-[200px]">
//                 {msg.message}
//               </td>

//               <td className="p-2 border flex gap-2">
//                 {/* View Button */}
//                 <button
//                   onClick={() => setSelectedMsg(msg)}
//                   className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
//                 >
//                   View
//                 </button>

//                 {/* Delete Button */}
//                 <button
//                   onClick={() => handleDelete(msg._id)}
//                   className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}

//           {currentMessages.length === 0 && (
//             <tr>
//               <td
//                 className="p-3 text-center text-gray-500 border"
//                 colSpan="7"
//               >
//                 No messages found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>

//       {/* Pagination */}
//       <div className="flex justify-center mt-4 gap-2">
//         <button
//           disabled={currentPage === 1}
//           onClick={() => setCurrentPage(currentPage - 1)}
//           className="px-3 py-1 border rounded disabled:opacity-50"
//         >
//           Prev
//         </button>

//         <span className="px-3 py-1">
//           Page {currentPage} of {totalPages}
//         </span>

//         <button
//           disabled={currentPage === totalPages}
//           onClick={() => setCurrentPage(currentPage + 1)}
//           className="px-3 py-1 border rounded disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>

//       {/* ---------------------- VIEW MODAL ---------------------- */}
//       {selectedMsg && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5">
//           <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
//             <h2 className="text-xl font-bold mb-3">Message Details</h2>

//             <p><strong>Name:</strong> {selectedMsg.name}</p>
//             <p><strong>Email:</strong> {selectedMsg.email}</p>
//             <p><strong>Phone:</strong> {selectedMsg.phone}</p>
//             <p><strong>Applying For:</strong> {selectedMsg.jobTitle}</p>

//             <p className="mt-2"><strong>Resume:</strong></p>
//             <a
//               href={selectedMsg.resume}
//               download={selectedMsg.resumeName}
//               className="text-blue-600 underline hover:text-blue-800"
//             >
//               {selectedMsg.resumeName}
//             </a>

//             <p className="mt-2"><strong>Message:</strong></p>
//             <p className="bg-gray-100 p-2 rounded">{selectedMsg.message}</p>

//             <p className="mt-2 text-sm text-gray-500">
//               <strong>Date:</strong>{" "}
//               {new Date(selectedMsg.createdAt).toLocaleString()}
//             </p>

//             <button
//               onClick={() => setSelectedMsg(null)}
//               className="mt-4 w-full bg-gray-800 text-white py-2 rounded hover:bg-black"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





import { useState } from "react";
import { Trash2 } from "lucide-react";


const dummyMessages = [
  {
    _id: "1",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    jobTitle: "Frontend Developer",
    message: "I want to know about your services.",
    resumeName: "Rahul_Resume.pdf",
    resume: "https://example.com/Rahul_Resume.pdf",
    createdAt: "2025-02-10T10:20:00",
  },
  {
    _id: "2",
    name: "Aisha Khan",
    email: "aisha@gmail.com",
    phone: "9988776655",
    jobTitle: "UI/UX Designer",
    message: "Please contact me for collaboration.",
    resumeName: "Aisha_CV.docx",
    resume: "https://example.com/Aisha_CV.docx",
    createdAt: "2025-02-11T15:45:00",
  },
  {
    _id: "3",
    name: "Mehran",
    email: "mehran@example.com",
    phone: "9090909090",
    jobTitle: "MERN Stack Developer",
    message: "I need support for login issue.",
    resumeName: "Mehran_Resume.doc",
    resume: "https://example.com/Mehran_Resume.doc",
    createdAt: "2025-02-12T09:30:00",
  },
];

export default function Career_List() {
  const [messages, setMessages] = useState(dummyMessages);
  const [search, setSearch] = useState("");
  const [selectedMsg, setSelectedMsg] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const messagesPerPage = 5;

  // Post Job Modal
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [jobPosts, setJobPosts] = useState([]);
  const [newJob, setNewJob] = useState({
    title: "",
    location: "",
    type: "",
    description: "",
  });

  // Search Filter
  const filteredMessages = messages.filter(
    (msg) =>
      msg.name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      msg.phone.includes(search) ||
      msg.jobTitle.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination Data
  const totalPages = Math.ceil(filteredMessages.length / messagesPerPage);
  const currentMessages = filteredMessages.slice(
    (currentPage - 1) * messagesPerPage,
    currentPage * messagesPerPage
  );

  // Delete Message
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      setMessages(messages.filter((msg) => msg._id !== id));
    }
  };


  // Delete Job Post
const deleteJobPost = (id) => {
  if (window.confirm("Delete this job post?")) {
    setJobPosts(jobPosts.filter((job) => job.id !== id));
  }
};


  return (
    <div className="p-5 w-full">

      {/* HEADER + POST JOB BUTTON */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
        <h2 className="text-2xl font-bold">Career Applications</h2>

        <button
          onClick={() => setJobModalOpen(true)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Post New Job
        </button>
      </div>

      {/* JOB POST MODAL */}
      {jobModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-xl shadow-xl">

            <h2 className="text-xl font-bold mb-4">Post New Job</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setJobPosts([...jobPosts, { ...newJob, id: Date.now() }]);
                setNewJob({ title: "", location: "", type: "", description: "" });
                setJobModalOpen(false);
              }}
            >
              {/* Title */}
              <label className="block mb-1 font-medium">Job Title</label>
              <input
                required
                type="text"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                className="w-full p-2 border rounded mb-3"
              />

              {/* Location */}
              <label className="block mb-1 font-medium">Location</label>
              <input
                required
                type="text"
                value={newJob.location}
                onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                className="w-full p-2 border rounded mb-3"
              />

              {/* Type */}
              <label className="block mb-1 font-medium">Job Type</label>
              <select
                required
                value={newJob.type}
                onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
                className="w-full p-2 border rounded mb-3"
              >
                <option value="">Select Type</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>

              {/* Description */}
              <label className="block mb-1 font-medium">Description</label>
              <textarea
                required
                value={newJob.description}
                onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                className="w-full p-2 border rounded mb-3"
                rows={3}
              />

              <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
                Post Job
              </button>

              <button
                type="button"
                onClick={() => setJobModalOpen(false)}
                className="mt-3 w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
              >
                Cancel
              </button>
            </form>

          </div>
        </div>
      )}

      {/* POSTED JOBS DISPLAY */}
      <div className="mt-10">
        <h3 className="text-xl font-bold mb-3">Posted Jobs</h3>

        {jobPosts.length === 0 ? (
          <p className="text-gray-600">No jobs posted yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {jobPosts.map((job) => (
              <div key={job.id} className="p-4 border rounded shadow bg-white">
                <h4 className="font-bold text-lg">{job.title}</h4>
                <p className="text-gray-600">{job.location}</p>
                <p className="text-sm">{job.type}</p>
                <p className="mt-2">{job.description}</p>
                <button
                    onClick={() => deleteJobPost(job.id)}
                    className="mt-3 w-10 h-10 flex items-center justify-center bg-red-600 text-white rounded-full hover:bg-red-700 transition"
                  >
                    <Trash2 size={18} />
                  </button>
              </div>
            ))}
          </div>    
        )}
      </div>

      

      


  
    <div className=" flex justify-between my-4">
   {/* CONTACT MESSAGES */}
      <h2 className="text-2xl font-bold">Contact Messages</h2>
        {/* Search Bar Section */}
        <input
          type="text"
          placeholder="Search by name, email, phone or job title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-3 border rounded shadow-sm  focus:ring-2 focus:ring-blue-400"
        />
      </div>



      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border rounded">
          <thead className="bg-gray-100 text-sm md:text-base">
            <tr>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Phone</th>
              <th className="p-2 border">Job Title</th>
              <th className="p-2 border">Resume</th>
              <th className="p-2 border">Message</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentMessages.map((msg) => (
              <tr key={msg._id} className="hover:bg-gray-50 text-sm md:text-base">
                <td className="p-2 border">{msg.name}</td>
                <td className="p-2 border">{msg.email}</td>
                <td className="p-2 border">{msg.phone}</td>
                <td className="p-2 border">{msg.jobTitle}</td>

                <td className="p-2 border">
                  <a href={msg.resume} download className="text-blue-600 underline">
                    {msg.resumeName}
                  </a>
                </td>

                <td className="p-2 border truncate max-w-[150px] md:max-w-[250px]">
                  {msg.message}
                </td>

                <td className="p-2 border flex gap-2 justify-center">
                  <button
                    onClick={() => setSelectedMsg(msg)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs md:text-sm"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs md:text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {currentMessages.length === 0 && (
              <tr>
                <td colSpan="7" className="p-3 text-center text-gray-500">
                  No messages found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center mt-4 gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-3 py-1 border rounded disabled:bg-gray-200"
        >
          Prev
        </button>

        <span className="px-3 py-1">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-3 py-1 border rounded disabled:bg-gray-200"
        >
          Next
        </button>
      </div>

      {/* VIEW MODAL */}
      {selectedMsg && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-5 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-3">Message Details</h2>

            <p><strong>Name:</strong> {selectedMsg.name}</p>
            <p><strong>Email:</strong> {selectedMsg.email}</p>
            <p><strong>Phone:</strong> {selectedMsg.phone}</p>
            <p><strong>Applying For:</strong> {selectedMsg.jobTitle}</p>

            <p className="mt-2"><strong>Resume:</strong></p>
            <a
              href={selectedMsg.resume}
              download
              className="text-blue-600 underline"
            >
              {selectedMsg.resumeName}
            </a>

            <p className="mt-2"><strong>Message:</strong></p>
            <p className="bg-gray-100 p-2 rounded">{selectedMsg.message}</p>

            <p className="mt-2 text-sm text-gray-500">
              <strong>Date:</strong> {new Date(selectedMsg.createdAt).toLocaleString()}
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
