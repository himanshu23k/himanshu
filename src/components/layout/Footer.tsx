import { getFooterConfig } from "@/lib/contentLoader";

interface FooterProps {
  isDark?: boolean;
}

export default function Footer({ isDark = false }: FooterProps) {
  const footer = getFooterConfig();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`relative z-20 border-t ${
      isDark 
        ? "border-white/10 bg-dark-900" 
        : "border-gray-200 bg-gray-50"
    }`}>
      <div className="max-w-content mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Contact */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <a 
              href={`mailto:${footer.email}`}
              className={`transition-colors text-sm ${
                isDark 
                  ? "text-gray-400 hover:text-white" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {footer.email}
            </a>
            <a 
              href={footer.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors text-sm ${
                isDark 
                  ? "text-gray-400 hover:text-white" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              LinkedIn
            </a>
          </div>

          {/* Copyright */}
          <p className={`text-sm ${isDark ? "text-gray-600" : "text-gray-400"}`}>
            © {currentYear} {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
