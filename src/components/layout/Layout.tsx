import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className={`min-h-screen flex flex-col ${isHome ? "bg-dark-900" : "bg-gray-50"}`}>
      <Nav />
      <main className="flex-1">
        {children}
      </main>
      <Footer isDark={isHome} />
    </div>
  );
}
