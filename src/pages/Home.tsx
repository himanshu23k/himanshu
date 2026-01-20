import Hero from "@/components/identity/Hero";
import ValueSection from "@/components/identity/ValueSection";
import WorkPreview from "@/components/identity/WorkPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <div id="value-section">
        <ValueSection />
      </div>
      <WorkPreview />
    </>
  );
}
