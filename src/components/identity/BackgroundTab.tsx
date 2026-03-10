import { motion } from "framer-motion";
import { Zap, Trophy, GraduationCap } from "lucide-react";
import { loadBackgroundConfig } from "@/lib/contentLoader";
import { Timeline } from "@/components/ui/timeline";
import { TestimonialCarousel } from "@/components/ui/profile-card-testimonial-carousel";
import { ImageZoom } from "@/components/ui/zoomable-image";
import type {
  TimelineWorkEntry,
  TimelinePeriod,
  TimelineImageEntry,
  BackgroundProfileIntro,
} from "@/types/content";

function normalizeImage(entry: TimelineImageEntry): { previewUrl: string; zoomUrl: string } {
  if (typeof entry === "string") {
    return { previewUrl: entry, zoomUrl: entry };
  }
  const zoomUrl = entry.src;
  const previewUrl = entry.preview ?? entry.src;
  return { previewUrl, zoomUrl };
}

function ConnectorDivider({ text, subtitle }: { text?: string; subtitle?: string }) {
  const divider = text ? (
    <div className="flex items-center gap-6 my-12 lg:my-16">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-dark-500/60 to-transparent" />
      <span className="text-gray-500 text-xs font-medium tracking-wider uppercase shrink-0">
        {text}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-dark-500/60 to-transparent" />
    </div>
  ) : (
    <div className="my-12 lg:my-16 h-px bg-gradient-to-r from-transparent via-dark-500/40 to-transparent" />
  );

  if (subtitle) {
    return (
      <div>
        {divider}
        <p className="text-center text-gray-500 text-sm md:text-base leading-relaxed max-w-5xl w-full mx-auto px-4 mt-4 mb-12 lg:mb-16">
          {subtitle}
        </p>
      </div>
    );
  }

  return divider;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function WorkEntry({
  entry,
  index,
  impactLabel,
}: {
  entry: TimelineWorkEntry;
  index: number;
  impactLabel: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.06 }}
      className={index > 0 ? "mt-10 pt-10 border-t border-dark-600/20" : ""}
    >
      {/* Role + company */}
      <div className="mb-1.5">
        <span className="text-white font-semibold text-base md:text-[15px]">
          {entry.role}
        </span>
        <span className="text-gray-600 mx-2 text-sm">at</span>
        <span className="text-accentPalette-400 font-semibold text-base md:text-[15px]">
          {entry.company}
        </span>
      </div>

      {/* Duration */}
      <p className="text-gray-600 text-xs mb-4 font-mono">{entry.duration}</p>

      {/* Impact block — business impact headline + metrics */}
      {(entry.businessImpact || (entry.metrics && entry.metrics.length > 0)) && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-6 p-4 rounded-xl bg-accentPalette-500/[0.03] border border-accentPalette-500/10"
        >
          <div className="flex items-center gap-2 mb-3">
            <Zap size={13} className="text-accentPalette-400/70" />
            <span className="text-accentPalette-400/70 text-[11px] font-semibold uppercase tracking-widest">
              {impactLabel}
            </span>
          </div>

          {/* Business impact — the bold headline */}
          {entry.businessImpact && (
            <p className="text-white font-semibold text-sm md:text-base leading-snug mb-3">
              {entry.businessImpact}
            </p>
          )}

          {/* Supporting metrics */}
          {entry.metrics && entry.metrics.length > 0 && (
            <div className={`flex flex-wrap gap-x-6 gap-y-2 ${entry.businessImpact ? "pt-3 border-t border-accentPalette-500/10" : ""}`}>
              {entry.metrics.map((m, i) => (
                <span key={i} className="text-sm">
                  <span className="text-accentPalette-400 font-bold">{m.value}</span>
                  <span className="text-gray-500 ml-1.5">{m.label}</span>
                </span>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Highlights — left-border accent */}
      <ul className="space-y-3">
        {entry.highlights.map((h, i) => (
          <li
            key={i}
            className="text-gray-400 text-sm leading-relaxed pl-3.5 border-l-2 border-accentPalette-500/20 hover:border-accentPalette-500/50 transition-colors"
          >
            {h}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}


function RecognitionSection({
  recognition,
}: {
  recognition: TimelinePeriod["recognition"];
}) {
  if (!recognition || recognition.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mt-12 p-5 rounded-xl bg-amber-500/[0.04] border border-amber-500/10"
    >
      <div className="flex items-center gap-2 mb-4">
        <Trophy size={13} className="text-amber-400/70" />
        <span className="text-amber-400/70 text-[11px] font-semibold uppercase tracking-widest">
          Recognition
        </span>
      </div>
      <div className="space-y-3">
        {recognition.map((r, i) => (
          <div key={i}>
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-amber-300/90 font-medium">
                {r.title}
              </span>
              <span className="text-amber-500/50 text-xs">{r.year}</span>
            </div>
            {r.description && (
              <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">
                {r.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function PeriodContent({
  period,
  labels,
}: {
  period: TimelinePeriod;
  labels: { impact: string; education: string };
}) {
  return (
    <div>
      {/* Narrative — the story of this chapter */}
      {period.narrative && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-gray-300/80 text-sm md:text-base italic leading-relaxed mb-10 max-w-lg"
        >
          {period.narrative}
        </motion.p>
      )}

      {/* Work entries */}
      {period.work && (
        <div>
          {period.work.map((entry, i) => (
            <WorkEntry key={i} entry={entry} index={i} impactLabel={labels.impact} />
          ))}
        </div>
      )}

      {/* Recognition — separate warm container */}
      <RecognitionSection recognition={period.recognition} />

      {/* Education — with icon and subtle container */}
      {period.education && period.education.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mt-12 p-5 rounded-xl bg-accentPalette-500/[0.04] border border-accentPalette-500/10"
        >
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap size={14} className="text-accentPalette-400/70" />
            <span className="text-accentPalette-400/70 text-[11px] font-semibold uppercase tracking-widest">
              {labels.education}
            </span>
          </div>
          {period.education.map((e, i) => (
            <div key={i} className={i > 0 ? "mt-3" : ""}>
              <p className="text-white text-sm font-medium">{e.degree}</p>
              <p className="text-gray-500 text-xs mt-0.5">
                {e.institution} · {e.period}
              </p>
            </div>
          ))}
        </motion.div>
      )}

      {/* Explorations */}
      {period.explorations?.map((e, i) => (
        <div key={i} className="mt-6 text-sm text-gray-500 italic">
          <span className="text-gray-300 not-italic font-medium">{e.title}</span>
          {" — "}
          {e.description}
        </div>
      ))}

      {/* Images — atmospheric with hover lift */}
      {period.images && period.images.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="mt-14 grid grid-cols-2 gap-2.5 rounded-xl overflow-hidden"
        >
          {period.images.map((entry, i) => {
            const { previewUrl, zoomUrl } = normalizeImage(entry);
            const useZoomSrc = previewUrl !== zoomUrl;
            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="aspect-video bg-dark-700 flex items-center justify-center overflow-hidden rounded-lg"
              >
                <ImageZoom
                  src={previewUrl}
                  alt=""
                  loading="lazy"
                  {...(useZoomSrc && { zoomSrc: zoomUrl })}
                  className="w-full h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-500"
                />
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function BackgroundTab() {
  const { data } = loadBackgroundConfig();
  const { title, sections } = data;
  const profileIntro: BackgroundProfileIntro | undefined = data.profileIntro;

  const labels = {
    impact: data.labels?.impact ?? "Impact",
    education: data.labels?.education ?? "Education",
  };

  const timelineItems = data.timeline.map((period) => ({
    period: period.period,
    content: <PeriodContent period={period} labels={labels} />,
  }));

  return (
    <div>
      {/* Section Title — establishes the narrative arc */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight mb-12 lg:mb-16 max-w-4xl">
        {title.prefix && <span className="text-gray-400 italic">{title.prefix}</span>}
        {title.emphasis1 && <span className="text-white font-semibold">{title.emphasis1}</span>}
        {title.connector && <span className="text-gray-400 italic"> {title.connector} </span>}
        {title.emphasis2 && <span className="text-white font-semibold">{title.emphasis2}</span>}
        {title.suffix && <span className="text-gray-400">{title.suffix}</span>}
      </h2>

      {profileIntro && (
        <div className="mb-0">
          <TestimonialCarousel data={profileIntro} />
        </div>
      )}

      {/* Connector — visual & semantic bridge from profile to timeline */}
      <ConnectorDivider
        text={sections?.profileTimelineConnector ?? undefined}
        subtitle={sections?.connectorSubtitle}
      />

      <Timeline data={timelineItems} />

      {/* Links */}
      <div className="mt-16 pt-8 border-t border-dark-600/30">
        <div className="flex gap-6">
          <a
            href={data.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-accentPalette-400 transition-colors font-mono"
          >
            LinkedIn ↗
          </a>
          <a
            href={`mailto:${data.links.email}`}
            className="text-sm text-gray-400 hover:text-accentPalette-400 transition-colors font-mono"
          >
            Email ↗
          </a>
        </div>
      </div>
    </div>
  );
}
