import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface TimelineItem {
  period: string;
  content: React.ReactNode;
}

export function Timeline({ data }: { data: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineMetrics, setLineMetrics] = useState({ top: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateMetrics = () => {
      const items = el.querySelectorAll<HTMLElement>("[data-timeline-item]");
      if (items.length === 0) {
        setLineMetrics({ top: 0, height: el.scrollHeight });
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      // Dot sits at the top of each item's content box (after padding).
      // Use layout offsets — not getBoundingClientRect — so sticky doesn't skew height.
      const firstPad = parseFloat(getComputedStyle(first).paddingTop) || 0;
      const lastPad = parseFloat(getComputedStyle(last).paddingTop) || 0;
      const top = first.offsetTop + firstPad + 20; // h-10 / 2
      const bottom = last.offsetTop + lastPad + 20;
      setLineMetrics({ top, height: Math.max(0, bottom - top) });
    };

    updateMetrics();

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(updateMetrics);
    });
    observer.observe(el);
    window.addEventListener("resize", updateMetrics);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Fill advances as the timeline crosses the upper third of the viewport
    // (aligned with sticky period labels / tab bar)
    offset: ["start 30%", "end 30%"],
  });

  const heightTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [0, lineMetrics.height]
  );
  const opacityTransform = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  return (
    <div ref={containerRef} className="w-full font-sans">
      <div ref={ref} className="relative pb-10">
        {data.map((item, index) => (
          <div
            key={index}
            data-timeline-item
            className="flex justify-start pt-8 md:pt-20 md:gap-10"
          >
            {/* Left: sticky large period label + dot */}
            <div className="md:sticky flex flex-col md:flex-row z-40 items-center top-28 self-start max-w-xs lg:max-w-sm md:w-full">
              {/* Dot on the animated line — first dot pulses as "current" */}
              <div className="h-10 absolute left-8 w-10 -translate-x-1/2 rounded-full bg-dark-900 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`h-4 w-4 rounded-full border ${
                    index === 0
                      ? "bg-accentPalette-500/30 border-accentPalette-500/60 shadow-[0_0_8px_rgba(var(--accent-rgb,99,102,241),0.3)]"
                      : "bg-dark-600 border-dark-500"
                  }`}
                />
              </div>

              {/* Large period label — desktop (offset below dot) */}
              <h3 className="hidden md:block md:mt-8 text-xl md:pl-20 md:text-5xl font-bold text-neutral-700 dark:text-neutral-700">
                {item.period}
              </h3>
            </div>

            {/* Right: content */}
            <div className="relative pl-14 md:pl-4 w-full">
              {/* Mobile period label — prominent chapter marker */}
              <div className="md:hidden mb-6">
                <h3 className="text-2xl font-bold text-neutral-500 tracking-tight">
                  {item.period}
                </h3>
                <div className="mt-2 h-[1px] w-12 bg-gradient-to-r from-accentPalette-500/50 to-transparent" />
              </div>
              {item.content}
            </div>
          </div>
        ))}

        {/* Animated vertical line — from first dot to last dot */}
        <div
          style={{
            top: lineMetrics.top,
            height: lineMetrics.height,
          }}
          className="absolute left-8 overflow-hidden w-[2px] bg-gradient-to-b from-transparent via-dark-500 to-transparent [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-accentPalette-500 via-accentPalette-400 to-transparent rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
