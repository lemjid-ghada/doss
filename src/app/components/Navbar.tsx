import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Menu, X, LogOut } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setIsLoggedIn(true);
      try {
        const userData = JSON.parse(user);
        setUserName(userData.email?.split("@")[0] || "Utilisateur");
      } catch {
        setUserName("Utilisateur");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUserName("");
    navigate("/");
  };

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Commandes", path: "/orders" },
    { name: "Réservation", path: "/reservation" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl">🍽️</span>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-[#1a5f3f]">Benna Tounsiya</h1>
              <p className="text-xs text-[#155537] font-semibold">بنّة تونسية</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-[#1a5f3f] font-semibold"
                    : "text-gray-700 hover:text-[#1a5f3f]"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <span className="text-gray-700 font-semibold">👤 {userName}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2.5 rounded-full hover:bg-red-700 transition-colors duration-200 flex items-center gap-2"
                >
                  <LogOut size={18} />
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-[#1a5f3f] text-white px-6 py-2.5 rounded-full hover:bg-[#155537] transition-colors duration-200"
              >
                🔐 Connexion
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-[#1a5f3f] font-semibold"
                    : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {isLoggedIn ? (
              <>
                <div className="py-3 text-gray-700 font-semibold">👤 {userName}</div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="block w-full mt-2 bg-red-600 text-white px-6 py-2.5 rounded-full text-center hover:bg-red-700 transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <LogOut size={18} />
                  Déconnexion
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block mt-2 bg-[#1a5f3f] text-white px-6 py-2.5 rounded-full text-center hover:bg-[#155537] transition-colors duration-200"
              >
                🔐 Connexion
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
