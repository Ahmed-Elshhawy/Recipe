import { useNavigate } from "react-router-dom";

export default function Navbar({ toggleSidebar, isSidebarOpen }) {
  const navigate = useNavigate();

  return (
    <nav className="p-4 flex items-center justify-between z-50">
      {!isSidebarOpen && (
        <button
          aria-controls="default-sidebar"
          type="button"
          className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden 
                     hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 
                     dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 hover:cursor-pointer"
          onClick={toggleSidebar}
        >
          <span className="sr-only">Open sidebar</span>
          <svg
            className="w-6 h-6"
            aria-hidden="true"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              clipRule="evenodd"
              fillRule="evenodd"
              d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"
            />
          </svg>
        </button>
      )}
      
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-amber-500 hover:bg-amber-300 text-white font-bold rounded-lg sm:hidden
                   dark:bg-gray-800 dark:hover:bg-gray-700 hover:cursor-pointer"
      >
        ← Back
      </button>
    </nav>
  );
}
