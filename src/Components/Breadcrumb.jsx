import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb() {
  const location = useLocation();

  // Example: /dashboard/users/edit → ["dashboard", "users", "edit"]
  const parts = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="text-sm font-medium mb-4">
      <ol className="flex items-center text-gray-600">
        {/* Home */}
        <li>
          <Link to="/" className="hover:text-blue-600">
            Dashboard
          </Link>
        </li>

        {parts.map((part, index) => {
          const path = "/" + parts.slice(0, index + 1).join("/");
          const isLast = index === parts.length - 1;

          return (
            <li key={index} className="flex items-center">
              <ChevronRight className="w-4 h-4 mx-2" />

              {!isLast ? (
                <Link to={path} className="hover:text-blue-600">
                  {part.charAt(0).toUpperCase() + part.slice(1)}
                </Link>
              ) : (
                <span className="text-gray-900 font-semibold">
                  {part.charAt(0).toUpperCase() + part.slice(1)}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
