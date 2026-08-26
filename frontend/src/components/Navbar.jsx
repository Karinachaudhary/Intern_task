import { Link, useLocation } from "react-router-dom";

function Navbar({ onReloadAll }) {
  const location = useLocation();

  // Helper function for active link styling
  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return isActive
      ? "text-blue-400 font-semibold border-b-2 border-blue-400 pb-0.5"
      : "text-gray-300 hover:text-white font-medium transition";
  };

  const handleReload = () => {
    if (onReloadAll) {
      onReloadAll();
    } else {
      window.location.reload();
    }
  };

  return (
    <header className="bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Brand / Logo */}
        <Link to="/" className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
           <span className="text-blue-400">React</span> Tasks
        </Link>

        {/* Navigation Links */}
        <nav className="flex gap-6 items-center">
          <Link to="/" className={getLinkClass("/")}>
            Home
          </Link>
          
          <Link to="/ProductDashboard" className={getLinkClass("/ProductDashboard")}>
            Product Dashboard
          </Link>
          <Link to="/UserDashboard" className={getLinkClass("/UserDashboard")}>
            User Dashboard
            </Link>
        </nav>

        
      </div>
    </header>
  );
}

export default Navbar;