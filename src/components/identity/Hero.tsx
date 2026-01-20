import { useEffect, useRef } from "react";
import { loadHeroConfig } from "@/lib/contentLoader";
import LogoMarquee from "@/components/shared/LogoMarquee";

export default function Hero() {
  const { data } = loadHeroConfig();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const contentElement = contentRef.current;
    if (!contentElement) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      
      // Fade parameters - start fading at 0, fully faded at 600px
      const fadeStart = 500;
      const fadeEnd = 1000;
      
      let opacity: number;
      
      if (scrollY <= fadeStart) {
        opacity = 1;
      } else if (scrollY >= fadeEnd) {
        opacity = 0;
      } else {
        // Linear fade between fadeStart and fadeEnd
        opacity = 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart);
      }
      
      // Apply directly to DOM - bypasses React state for immediate response
      contentElement.style.opacity = String(opacity);
    };

    // Set initial state
    handleScroll();
    
    // Use scroll event with throttling via requestAnimationFrame
    let ticking = false;
    const scrollHandler = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", scrollHandler, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  const scrollToContent = () => {
    const valueSection = document.getElementById("value-section");
    if (valueSection) {
      valueSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Hero Section - Fixed background with sticky content */}
      <section className="relative h-screen">
        {/* Fixed background container */}
        <div className="fixed inset-0 w-full h-screen overflow-hidden z-0">
          {/* Video Background */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="/video-poster.jpg"
          >
            <source 
              src="https://res.cloudinary.com/anubhavshaala/video/upload/v1768858489/7762075-hd_1280_720_50fps_bjgfmv.mp4" 
              type="video/mp4" 
            />
          </video>

          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-dark-900/70" />

          {/* Gradient overlay for depth */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(ellipse 80% 50% at 50% 50%, 
                  rgba(14, 165, 233, 0.08) 0%, 
                  transparent 60%
                )
              `,
            }}
          />

          {/* Hero Content - Centered in viewport, fades on scroll */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div 
              ref={contentRef}
              className="flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
            >
              {/* Profile Image */}
              <div className="mb-10">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/10 bg-dark-700/80 backdrop-blur-sm">
                  <img 
                    src="https://res.cloudinary.com/anubhavshaala/image/upload/v1768858823/hk_yysftt.gif"
                    alt={data.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8">
                <span className="text-gray-400 italic">{data.headline.prefix}</span>{" "}
                <span className="text-white font-semibold">{data.headline.emphasis}</span>{" "}
                <span className="text-gray-400">{data.headline.suffix}</span>
              </h1>

              {/* Roles */}
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-0 text-gray-400 text-sm md:text-base mb-16">
                {data.roles.map((role, index) => (
                  <span key={index} className="flex items-center">
                    <span>{role}</span>
                    {index < data.roles.length - 1 && (
                      <span className="hidden md:inline mx-3 text-gray-600">|</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Scroll indicator */}
              <button
                onClick={scrollToContent}
                className="group"
                aria-label="Scroll to content"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-center transition-all group-hover:bg-white/10 group-hover:border-white/20">
                  <svg 
                    className="w-5 h-5 text-gray-400 animate-bounce-slow" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Marquee - Scrolls over the hero */}
      <div className="relative z-20">
        <LogoMarquee logos={data.companyLogos} />
      </div>
    </>
  );
}
