import logo from "../../assets/logo.png";
import { forwardRef } from "react";
import { NavLink } from "react-router-dom";

const Aside = forwardRef(({ isOpen }, ref) => {
  return (
    <aside
      ref={ref}
      className={`fixed top-0 left-0 z-50 w-64 h-screen bg-gray-50 dark:bg-gray-800 transition-transform
                  transform ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                  } sm:translate-x-0`}
    >
      <div className="h-full px-3 py-4 overflow-y-auto">
        {/* Logo */}
        <div className="mb-6">
          <img src={logo} className="w-full" alt="Logo" />
        </div>

        {/* Menu */}
        <ul className="space-y-4 mt-6 font-medium">
          {/* Meals */}
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 flex items-center gap-3 p-2 rounded-xl text-lg transition-all duration-300
        ${
          isActive
            ? "bg-amber-500 text-white shadow-lg shadow-orange-300"
            : "border border-gray-300 text-gray-700 hover:bg-amber-400 hover:text-white hover:scale-105 hover:shadow-xl hover:shadow-orange-50"
        }`
              }
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 512 512"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M445.588 56l-.026 384.352c6.881 11.323 14 15.677 19.97 15.648 5.924-.028 12.967-4.434 19.714-15.418L466.82 244.27l-.215-2.391 1.475-1.906c21.174-27.169 28.573-74.108 22.533-113.81-3.02-19.852-9.342-37.82-18.195-50.522-7.424-10.652-16.28-17.447-26.828-19.641h-.002zm-372.375.004l-.016 67.127-12.56-.016V56.008H46.332l.002 67.11H33.756v-67.11h-14.57v103.228c-.001 11.417 6.23 17.748 16.04 21.662l4.06 1.622-.09 4.37c-2 84.57-3.977 169.139-5.962 253.708C40.074 451.79 47.1 456.028 52.95 456c5.85-.028 12.87-4.377 19.623-15.432-2.315-84.547-4.63-169.096-6.941-253.644l-.12-4.4 4.073-1.606c10.324-4.106 17.039-11.074 17.039-21.676V56.004h-13.41zM256 95A161 161 0 0 0 95 256a161 161 0 0 0 161 161 161 161 0 0 0 161-161A161 161 0 0 0 256 95z"></path>
              </svg>
              <span>Meals</span>
            </NavLink>
          </li>

          {/* Ingredients */}
          <li>
            <NavLink
              to="/ingredients"
              className={({ isActive }) =>
                `px-4 flex items-center gap-3 p-2 rounded-xl text-lg transition-all duration-300
        ${
          isActive
            ? "bg-amber-500 text-white shadow-lg shadow-orange-300"
            : "border border-gray-300 text-gray-700 hover:bg-amber-400 hover:text-white hover:scale-105 hover:shadow-xl hover:shadow-orange-50"
        }`
              }
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 512 512"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M445.588 56l-.026 384.352c6.881 11.323 14 15.677 19.97 15.648 5.924-.028 12.967-4.434 19.714-15.418L466.82 244.27l-.215-2.391 1.475-1.906c21.174-27.169 28.573-74.108 22.533-113.81-3.02-19.852-9.342-37.82-18.195-50.522-7.424-10.652-16.28-17.447-26.828-19.641h-.002zm-372.375.004l-.016 67.127-12.56-.016V56.008H46.332l.002 67.11H33.756v-67.11h-14.57v103.228c-.001 11.417 6.23 17.748 16.04 21.662l4.06 1.622-.09 4.37c-2 84.57-3.977 169.139-5.962 253.708C40.074 451.79 47.1 456.028 52.95 456c5.85-.028 12.87-4.377 19.623-15.432-2.315-84.547-4.63-169.096-6.941-253.644l-.12-4.4 4.073-1.606c10.324-4.106 17.039-11.074 17.039-21.676V56.004h-13.41zM256 95A161 161 0 0 0 95 256a161 161 0 0 0 161 161 161 161 0 0 0 161-161A161 161 0 0 0 256 95z"></path>
              </svg>
              <span>Ingredients</span>
            </NavLink>
          </li>

          {/* Areas */}
          <li>
            <NavLink
              to="/areas"
              className={({ isActive }) =>
                `px-4 flex items-center gap-3 p-2 rounded-xl text-lg transition-all duration-300
        ${
          isActive
            ? "bg-amber-500 text-white shadow-lg shadow-orange-300"
            : "border border-gray-300 text-gray-700 hover:bg-amber-400 hover:text-white hover:scale-105 hover:shadow-xl hover:shadow-orange-50"
        }`
              }
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 512 512"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M445.588 56l-.026 384.352c6.881 11.323 14 15.677 19.97 15.648 5.924-.028 12.967-4.434 19.714-15.418L466.82 244.27l-.215-2.391 1.475-1.906c21.174-27.169 28.573-74.108 22.533-113.81-3.02-19.852-9.342-37.82-18.195-50.522-7.424-10.652-16.28-17.447-26.828-19.641h-.002zm-372.375.004l-.016 67.127-12.56-.016V56.008H46.332l.002 67.11H33.756v-67.11h-14.57v103.228c-.001 11.417 6.23 17.748 16.04 21.662l4.06 1.622-.09 4.37c-2 84.57-3.977 169.139-5.962 253.708C40.074 451.79 47.1 456.028 52.95 456c5.85-.028 12.87-4.377 19.623-15.432-2.315-84.547-4.63-169.096-6.941-253.644l-.12-4.4 4.073-1.606c10.324-4.106 17.039-11.074 17.039-21.676V56.004h-13.41zM256 95A161 161 0 0 0 95 256a161 161 0 0 0 161 161 161 161 0 0 0 161-161A161 161 0 0 0 256 95z"></path>
              </svg>
              <span>Areas</span>
            </NavLink>
          </li>
        </ul>
      </div>
    </aside>
  );
});

export default Aside;
