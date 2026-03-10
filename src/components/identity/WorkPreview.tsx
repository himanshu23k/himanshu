import { useState, useEffect } from "react";
import ThinkingTab from "./ThinkingTab";
import WhatIveBuiltTab from "./WhatIveBuiltTab";
import BackgroundTab from "./BackgroundTab";

type TabId = "how-i-think" | "what-ive-built" | "background";

export default function WorkPreview() {
  const [activeTab, setActiveTab] = useState<TabId>("background");
  const [isAtBottom, setIsAtBottom] = useState(false);

  const tabs: { id: TabId; label: string }[] = [
    { id: "background", label: "About me" },
    { id: "what-ive-built", label: "My Stories" },
    { id: "how-i-think", label: "My Thinking" },
  ];

  // Find the next tab after the active one
  const getNextTab = (): TabId | null => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    if (currentIndex === -1 || currentIndex === tabs.length - 1) {
      return null; // No next tab
    }
    return tabs[currentIndex + 1].id;
  };

  const nextTabId = getNextTab();

  // Detect when user is at bottom of page
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      // Check if at bottom (with small threshold for better UX)
      const isBottom = scrollTop + windowHeight >= documentHeight - 10;
      setIsAtBottom(isBottom);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case "how-i-think":
        return <ThinkingTab />;
      case "what-ive-built":
        return <WhatIveBuiltTab />;
      case "background":
        return <BackgroundTab />;
      default:
        return <ThinkingTab />;
    }
  };

  return (
    <section id="work-preview" className="relative z-40 py-20 lg:py-28 bg-dark-800">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Tabs - Sticky across breakpoints */}
        <div className="sticky top-0 z-50 pt-4 pb-4 bg-dark-800/95 backdrop-blur-sm">
          <div className="flex gap-8 mb-6">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const isNextTab = isAtBottom && nextTabId === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-base lg:text-lg transition-opacity duration-300 relative ${
                    isActive
                      ? "text-white opacity-100"
                      : isNextTab
                      ? "text-gray-500 opacity-85 animate-opacity-fade"
                      : "text-gray-500 opacity-50 hover:opacity-65"
                  }`}
                >
                  {tab.label}
                  {isNextTab && (
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-gray-500 animate-underline-fade" />
                  )}
                </button>
              );
            })}
          </div>
          {/* Subtle divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-700/30 to-transparent" />
        </div>

        {/* Tab Content */}
        <div className="mt-12 lg:mt-16">{renderTabContent()}</div>
      </div>
    </section>
  );
}
