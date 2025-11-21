// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (form.email === "admin@gmail.com" && form.password === "123456") {
//       localStorage.setItem("authToken", "SAMPLE_TOKEN_123");
//       navigate("/"); // redirect to dashboard
//     } else {
//       setError("Invalid email or password!");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
//       <form
//         className="bg-white p-8 shadow-lg rounded w-[350px]"
//         onSubmit={handleLogin}
//       >
//         <h2 className="text-2xl font-bold text-center mb-6">Admin Login</h2>

//         {error && <p className="text-red-600 mb-3">{error}</p>}

//         <input
//           type="email"
//           placeholder="Email"
//           className="border p-3 w-full rounded mb-4"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           className="border p-3 w-full rounded mb-4"
//           value={form.password}
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//         />

//         <button
//           type="submit"
//           className="bg-blue-600 w-full text-white py-3 rounded hover:bg-blue-700"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }



import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";


const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // DEMO AUTH (replace with backend later)
    if (email === "admin@gmail.com" && password === "admin123") {
      onLogin();
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Admin Login
        </h2>

        {error && (
          <div className="bg-red-100 text-red-600 px-3 py-2 rounded mb-3 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* Email */}
          <label className="block mb-3">
            <span className="text-gray-700">Email</span>
            <input
              type="email"
              className="w-full mt-1 px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          {/* Password */}
          <label className="block mb-3">
            <span className="text-gray-700">Password</span>
            <div className="relative mt-1">
              <input
                type={showPass ? "text" : "password"}
                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="absolute right-3 top-2 cursor-pointer text-gray-500"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? (
                    <EyeOff size={20} strokeWidth={1.75} />
                    ) : (
                    <Eye size={20} strokeWidth={1.75} />
                    )}
              </span>
            </div>
          </label>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 mt-4 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;
