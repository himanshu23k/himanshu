import type { CompanyLogo as CompanyLogoType } from "@/types/content";

interface CompanyLogoProps {
  logo: CompanyLogoType;
}

export default function CompanyLogo({ logo }: CompanyLogoProps) {
  return (
    <div className="flex items-center">
      {/* Use text-based logo as placeholder since we don't have actual SVG */}
      <span 
        className="text-gray-400 text-sm font-medium opacity-60"
        title={logo.alt}
      >
        {logo.name}
      </span>
    </div>
  );
}
