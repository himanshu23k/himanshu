import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"
import type { WorkHighlight } from "@/types/content"
import {
  CardCurtainReveal,
  CardCurtainRevealBody,
  CardCurtainRevealDescription,
  CardCurtainRevealFooter,
  CardCurtainRevealTitle,
} from "@/components/ui/card-curtain-reveal"

interface CurtainDecisionCardProps {
  highlight: WorkHighlight
}

export default function CurtainDecisionCard({ highlight }: CurtainDecisionCardProps) {
  const isComingSoon = highlight.status === "coming-soon"

  const cardContent = (
    <CardCurtainReveal
      className="h-[380px] lg:h-[420px] gap-4 border border-white/[0.14] hover:border-white/30
        bg-dark-900 transition-colors duration-300 cursor-pointer rounded-lg"
    >
      <CardCurtainRevealBody className="flex flex-col">
        <CardCurtainRevealDescription>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-gray-500 uppercase tracking-wider">
              {highlight.role}
            </span>
            <span className="text-gray-700">·</span>
            <span className="text-xs text-gray-500 uppercase tracking-wider">
              {highlight.company}
            </span>
            {isComingSoon && (
              <span className="ml-1 px-2 py-0.5 text-[10px] font-medium rounded bg-white/5 text-gray-500 uppercase tracking-wide">
                Soon
              </span>
            )}
          </div>
        </CardCurtainRevealDescription>

        <CardCurtainRevealTitle
          initialY={60}
          className="mt-4 text-xl lg:text-2xl font-semibold text-white tracking-tight"
        >
          {highlight.title}
        </CardCurtainRevealTitle>

        <CardCurtainRevealDescription className="mt-3">
          <p className="text-sm text-gray-400 leading-relaxed line-clamp-4">
            {highlight.decisionHook}
          </p>
        </CardCurtainRevealDescription>

        <div className="mt-auto pt-4 pb-4 flex items-center gap-2 text-sm text-white/70">
          <span>{isComingSoon ? "Coming soon" : "View story"}</span>
          {!isComingSoon && <ArrowUpRight className="w-4 h-4" />}
        </div>
      </CardCurtainRevealBody>

      <CardCurtainRevealFooter className="mt-auto flex-shrink-0">
        <div className="h-40 w-full rounded-lg overflow-hidden bg-gradient-to-br from-dark-500/80 to-dark-700">
          <img
            src={highlight.image.src}
            alt={highlight.image.alt}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none"
            }}
          />
        </div>
      </CardCurtainRevealFooter>
    </CardCurtainReveal>
  )

  const [isHovered, setIsHovered] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  const paragraphTranslateY = isHovered ? 0 : isMobile ? -120 : -200

  return (
    <div
      className="flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isComingSoon ? (
        <div>{cardContent}</div>
      ) : (
        <Link to={highlight.decisionLink} className="block">
          {cardContent}
        </Link>
      )}
      <motion.p
        className="text-sm text-gray-500 italic leading-relaxed pl-0 pr-1"
        animate={{
          translateY: paragraphTranslateY,
          marginTop: isHovered ? 16 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {highlight.whyItMattered}
      </motion.p>
    </div>
  )
}
