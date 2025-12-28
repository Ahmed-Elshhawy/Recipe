import logo from "../../assets/logo.png";
export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 shadow-sm z-55 pb-10 w-full">
      <div className="w-full px-6 py-4 md:py-6 flex flex-row justify-between items-center">
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src={logo} className="h-8" alt="Logo" />
          <span className="text-2xl font-semibold dark:text-white">Recipe</span>
        </a>

        <span className="text-blue-700 font-bold text-2xl">ELShehawy</span>
      </div>

      <hr className="border-gray-200 dark:border-gray-700 my-4 mx-6" />

      <div className="text-sm text-gray-500 dark:text-gray-400 text-center px-6">
        © 2025{" "}
        <a href="https://www.facebook.com/EINagy" className="hover:underline">
          Nagy Osama™
        </a>
        . All Rights Reserved.
      </div>
    </footer>
  );
}
