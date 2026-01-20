import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getNavigationItems } from "@/lib/contentLoader";

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = getNavigationItems();
  
  const isHome = location.pathname === "/";
  const isDark = isHome; // Dark nav on home, light on other pages

  const handleBack = () => {
    navigate(-1); // Use browser back to preserve scroll position
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
        isDark 
          ? "bg-transparent" 
          : "bg-gray-50/80 backdrop-blur-md border-b border-gray-200/50"
      }`}>
        <div className="max-w-content mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 -ml-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center flex-1 gap-8">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-sm font-medium transition-colors px-3 py-2 rounded-md ${
                      isDark
                        ? isActive 
                          ? "text-white bg-white/10" 
                          : "text-gray-400 hover:text-white"
                        : isActive 
                          ? "text-gray-900" 
                          : "text-gray-500 hover:text-gray-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              
              {/* Back link on decision pages */}
              {!isHome && (
                <button
                  onClick={handleBack}
                  className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  ← Back
                </button>
              )}
            </div>

            {/* Spacer for mobile */}
            <div className="md:hidden" />
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className={`absolute top-0 left-0 w-64 h-full ${
            isDark ? "bg-dark-800" : "bg-white"
          } shadow-xl p-6 pt-20`}>
            <div className="flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-lg font-medium transition-colors ${
                      isDark
                        ? isActive ? "text-white" : "text-gray-400"
                        : isActive ? "text-gray-900" : "text-gray-500"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              
              {!isHome && (
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleBack();
                  }}
                  className={`text-lg font-medium text-left ${isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  ← Back
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
