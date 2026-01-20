import type { CompanyLogo } from "@/types/content";

interface LogoMarqueeProps {
  logos: CompanyLogo[];
}

export default function LogoMarquee({ logos }: LogoMarqueeProps) {
  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden py-8 bg-black/95" style={{ boxShadow: '0 -10px 30px -5px rgba(0, 0, 0, 0.5)' }}>
      {/* Left gradient overlay - 10% screen width, black to transparent */}
      <div 
        className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none"
        style={{ 
          width: '15vw',
          background: 'linear-gradient(to right, rgb(0, 0, 0) 0%, transparent 100%)'
        }}
      />
      
      {/* Right gradient overlay - 10% screen width, transparent to black */}
      <div 
        className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none"
        style={{ 
          width: '15vw',
          background: 'linear-gradient(to left, rgb(0, 0, 0) 0%, transparent 100%)'
        }}
      />
      
      {/* Scrolling container */}
      <div className="flex whitespace-nowrap animate-marquee">
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 mx-28 md:mx-36"
          >
            <span className="text-gray-500 text-sm md:text-base font-medium opacity-60 hover:opacity-100 transition-opacity">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
