// Styles for Sidebar (if used in dashboard layout)
export const sidebarStyles = {
  container:
    "h-screen w-64 bg-gray-800 text-white flex flex-col justify-between fixed top-0 left-0 p-4",
  brand:
    "text-2xl font-bold text-white mb-8 text-center tracking-wide",
  navList: "flex flex-col gap-3",
  navItem:
    "flex items-center gap-3 px-4 py-2 rounded-lg text-gray-200 hover:bg-gray-700 hover:text-white transition duration-150",
  activeNavItem:
    "bg-blue-600 text-white font-semibold shadow",
  icon: "w-5 h-5",
  logoutButton:
    "mt-auto bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition-colors duration-200",
};
