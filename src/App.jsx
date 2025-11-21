// // // import React, { useState } from "react";
// // // import Header from "./Components/Header";
// // // import Sidebar from "./Components/Sidebar";
// // // import Dashboard from "./Components/Dashboard";
// // // import ProductPage from "./Components/ProductPage";
// // // import { Routes, Route } from "react-router-dom";
// // // import Hero_manage from "./Pages/Hero/Hero_manage";
// // // import About_manage from "./Pages/About/About_manage";
// // // import Service_manage from "./Pages/Web-services/Service_manage";
// // // import Portfolio_manage from "./Pages/Portfolio/Portfolio_manage";
// // // import Products_List from "./Pages/Products/Products_List";
// // // import Career_List from "./Pages/Career/Career_List";
// // // import Contact from "./Pages/Contact/Contact";




// // // const App = () => {
// // //   const [isSidebarOpen, setSidebarOpen] = useState(true);

// // //   return (
// // //     <div className="flex">
// // //       <Sidebar isOpen={isSidebarOpen} />

// // //       <div className="flex-1">
// // //         <Header
// // //           isSidebarOpen={isSidebarOpen}
// // //           setSidebarOpen={setSidebarOpen}
// // //         />

// // //         <main className="min-h-screen">
// // //           <div className="flex-1 p-8">
// // //             <Routes>
// // //               <Route path="/" element={<Dashboard />} />
// // //               <Route path="/product" element={<ProductPage />} />


// // //                {/* hero  routes when needed */ }

// // //               < Route path="/home/manage" element={ <Hero_manage/> } />
// // //                < Route path="/about/mange" element={ < About_manage /> } />
// // //                 < Route path="/services/manage" element={ < Service_manage /> } />
// // //                 < Route path="/portfolio/manage" element={ < Portfolio_manage /> } />
// // //                 < Route path="/product/list" element={ < Products_List /> } />
// // //                 < Route path="/career/list" element={ < Career_List /> } />
// // //                 < Route path="/contact/list" element={ < Contact/> } />




// // //             </Routes>
// // //           </div>
// // //         </main>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default App;




// // import React, { useState, useEffect } from "react";
// // import { Routes, Route, Navigate, useNavigate , useLocation } from "react-router-dom";


// // import Header from "./Components/Header";
// // import Sidebar from "./Components/Sidebar";
// // import Dashboard from "./Components/Dashboard";
// // import ProductPage from "./Components/ProductPage";

// // import Hero_manage from "./Pages/Hero/Hero_manage";
// // import About_manage from "./Pages/About/About_manage";
// // import Service_manage from "./Pages/Web-services/Service_manage";
// // import Portfolio_manage from "./Pages/Portfolio/Portfolio_manage";
// // import Products_List from "./Pages/Products/Products_List";
// // import Career_List from "./Pages/Career/Career_List";
// // import Contact from "./Pages/Contact/Contact";

// // // Login Page
// // import Login from "./Pages/Auth/Login";





// // const ProtectedRoute = ({ isAuth, children }) => {
// //   if (!isAuth) {
// //     return <Navigate to="/login" replace />;
// //   }
// //   return children;
// // };

// // const App = () => {
// //   const location = useLocation();
// //   const isLoginPage = location.pathname === "/login";
// //   const [isSidebarOpen, setSidebarOpen] = useState(true);
// //   const [isAuth, setIsAuth] = useState(false);

// //   const navigate = useNavigate();

// //   // Run once when app loads
// //   useEffect(() => {
// //     const storedAuth = localStorage.getItem("isAuth");
// //     if (storedAuth === "true") {
// //       setIsAuth(true);
// //     }
// //   }, []);

// //   const handleLogin = () => {
// //     localStorage.setItem("isAuth", "true");
// //     setIsAuth(true);
// //     navigate("/"); // go to dashboard
// //   };

// //   const handleLogout = () => {
// //     localStorage.removeItem("isAuth");
// //     setIsAuth(false);
// //     navigate("/login");
// //   };

// //   return (

// //   <div className="flex">

// //   {/* SHOW SIDEBAR ONLY IF LOGGED IN AND NOT ON LOGIN PAGE */}
// //   {isAuth && !isLoginPage && <Sidebar isOpen={isSidebarOpen} />}

// //   <div className="flex-1">

// //     {/* SHOW HEADER ONLY IF LOGGED IN AND NOT ON LOGIN PAGE */}
// //     {isAuth && !isLoginPage && (
// //       <Header
// //         isSidebarOpen={isSidebarOpen}
// //         setSidebarOpen={setSidebarOpen}
// //         onLogout={handleLogout}
// //       />
// //     )}


// //         <main className="min-h-screen">
// //           <div className="flex-1 p-8">
// //             <Routes>
// //               {/* LOGIN PAGE */}
// //               <Route
// //                 path="/login"
// //                 element={<Login onLogin={handleLogin} />}
// //               />

// //               {/* PROTECTED ROUTES */}
// //               <Route
// //                 path="/"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <Dashboard />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               <Route
// //                 path="/product"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <ProductPage />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               {/* Hero routes */}
// //               <Route
// //                 path="/home/manage"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <Hero_manage />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               <Route
// //                 path="/about/mange"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <About_manage />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               <Route
// //                 path="/services/manage"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <Service_manage />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               <Route
// //                 path="/portfolio/manage"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <Portfolio_manage />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               <Route
// //                 path="/product/list"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <Products_List />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               <Route
// //                 path="/career/list"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <Career_List />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //               <Route
// //                 path="/contact/list"
// //                 element={
// //                   <ProtectedRoute isAuth={isAuth}>
// //                     <Contact />
// //                   </ProtectedRoute>
// //                 }
// //               />

// //             </Routes>
// //           </div>
// //         </main>
// //       </div>
// //     </div>
// //   );



  
// // };

// // export default App;




// import React, { useState, useEffect } from "react";
// import {
//   Routes,
//   Route,
//   Navigate,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";

// import Header from "./Components/Header";
// import Sidebar from "./Components/Sidebar";
// import Dashboard from "./Components/Dashboard";
// import ProductPage from "./Components/ProductPage";

// import Hero_manage from "./Pages/Hero/Hero_manage";
// import About_manage from "./Pages/About/About_manage";
// import Service_manage from "./Pages/Web-services/Service_manage";
// import Portfolio_manage from "./Pages/Portfolio/Portfolio_manage";
// import Products_List from "./Pages/Products/Products_List";
// import Career_List from "./Pages/Career/Career_List";
// import Contact from "./Pages/Contact/Contact";

// import Login from "./Pages/Auth/Login";
// import Breadcrumb from "./Components/Breadcrumb";

// // PROTECTED ROUTE COMPONENT
// const ProtectedRoute = ({ isAuth, children }) => {
//   if (!isAuth) return <Navigate to="/login" replace />;
//   return children;
// };

// const App  = () => {
//   const location = useLocation();
//   const isLoginPage = location.pathname === "/login";

//   const [isSidebarOpen, setSidebarOpen] = useState(true);
//   const [isAuth, setIsAuth] = useState(false);

//   const navigate = useNavigate();

//   // Check login on app start
//   useEffect(() => {
//     const auth = localStorage.getItem("isAuth");
//     if (auth === "true") {
//       setIsAuth(true);
//     }
//   }, []);

//   const handleLogin = () => {
//     localStorage.setItem("isAuth", "true");
//     setIsAuth(true);
//     navigate("/"); // Go to dashboard after login
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("isAuth");
//     setIsAuth(false);
//     navigate("/login"); // Redirect to login
//   };

//   return (
//     <div className="flex">
    

//       {/* SHOW SIDEBAR ONLY WHEN LOGGED IN */}
//       {isAuth && !isLoginPage && <Sidebar isOpen={isSidebarOpen} />}

//       <div className="flex-1">

//         {/* SHOW HEADER ONLY WHEN LOGGED IN */}
//         {isAuth && !isLoginPage && (
//           <Header
//             isSidebarOpen={isSidebarOpen}
//             setSidebarOpen={setSidebarOpen}
//             onLogout={handleLogout}
//           />
//         )}



//         <main className="min-h-screen">
//           <div className="flex-1 p-8">

//               {/* breadcrumb  */}

//               <Breadcrumb/>

//             <Routes>

//               {/* LOGIN PAGE (NOT PROTECTED) */}
//               <Route path="/login" element={<Login onLogin={handleLogin} />} />

//               {/* PROTECTED ROUTES */}
//               <Route
//                 path="/"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <Dashboard />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/product"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <ProductPage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/home/manage"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <Hero_manage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/about/mange"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <About_manage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/services/manage"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <Service_manage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/portfolio/manage"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <Portfolio_manage />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/product/list"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <Products_List />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/career/list"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <Career_List />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="/contact/list"
//                 element={
//                   <ProtectedRoute isAuth={isAuth}>
//                     <Contact />
//                   </ProtectedRoute>
//                 }
//               />

//             </Routes>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default App;



import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";
import ProductPage from "./Components/ProductPage";

import Hero_manage from "./Pages/Hero/Hero_manage";
import About_manage from "./Pages/About/About_manage";
import Service_manage from "./Pages/Web-services/Service_manage";
import Portfolio_manage from "./Pages/Portfolio/Portfolio_manage";
import Products_List from "./Pages/Products/Products_List";
import Career_List from "./Pages/Career/Career_List";
import Contact from "./Pages/Contact/Contact";

import Login from "./Pages/Auth/Login";
import Breadcrumb from "./Components/Breadcrumb";

// PROTECTED ROUTE
const ProtectedRoute = ({ isAuth, children }) => {
  return isAuth ? children : <Navigate to="/login" replace />;
};

const App = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  const navigate = useNavigate();

  // Load auth on app start
  useEffect(() => {
    const auth = localStorage.getItem("isAuth");
    if (auth === "true") setIsAuth(true);
  }, []);

  const handleLogin = () => {
    localStorage.setItem("isAuth", "true");
    setIsAuth(true);
    navigate("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    setIsAuth(false);
    navigate("/login");
  };

  return (
    <div className="flex">

      {isAuth && !isLoginPage && <Sidebar isOpen={isSidebarOpen} />}

      <div className="flex-1">

        {isAuth && !isLoginPage && (
          <Header
            isSidebarOpen={isSidebarOpen}
            setSidebarOpen={setSidebarOpen}
            onLogout={handleLogout}
          />
        )}

        <main className="min-h-screen">
          <div className="flex-1 p-8">

            {isAuth && !isLoginPage && <Breadcrumb />}

            <Routes>

              {/* LOGIN PAGE */}
              <Route path="/login" element={<Login onLogin={handleLogin} />} />

              {/* ALL PROTECTED ROUTES */}
              <Route
                path="/"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/product"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <ProductPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/home/manage"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <Hero_manage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/about/manage"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <About_manage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/services/manage"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <Service_manage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/portfolio/manage"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <Portfolio_manage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/product/list"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <Products_List />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/career/list"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <Career_List />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/contact/list"
                element={
                  <ProtectedRoute isAuth={isAuth}>
                    <Contact />
                  </ProtectedRoute>
                }
              />

            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
