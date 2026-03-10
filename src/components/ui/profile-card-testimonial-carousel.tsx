"use client";

import { motion } from "framer-motion";
import { PhoneCall, Mail, MessageCircle, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BackgroundProfileIntro } from "@/types/content";

const FALLBACK_PROFILE: BackgroundProfileIntro = {
  name: "Himanshu KK",
  title: "Senior Product Manager, Mosaic Wellness",
  description:
    "Product Leader with 4+ years building AI systems and consumer platforms in telehealth. Currently driving AI-powered doctor operations — from audit automation to allocation intelligence — scaling to 99.5% audit coverage.",
  imageUrl:
    "https://res.cloudinary.com/anubhavshaala/image/upload/v1768858823/hk_yysftt.gif",
  phone: "+918699986425",
  email: "hello.hemanshoo@gmail.com",
  whatsappNumber: "8699986425",
  linkedinUrl: "https://linkedin.com/in/himanshukk",
};

function buildSocialIcons(profile: BackgroundProfileIntro) {
  const phoneHref = profile.phone ? `tel:${profile.phone}` : undefined;
  const emailHref = profile.email ? `mailto:${profile.email}` : undefined;
  const whatsappHref = profile.whatsappNumber
    ? `https://wa.me/${profile.whatsappNumber}`
    : undefined;

  return [
    { icon: PhoneCall, url: phoneHref, label: "Call" },
    { icon: Mail, url: emailHref, label: "Email" },
    { icon: MessageCircle, url: whatsappHref, label: "WhatsApp" },
    { icon: Linkedin, url: profile.linkedinUrl, label: "LinkedIn" },
  ];
}

export interface ProfileCardProps {
  className?: string;
  data?: BackgroundProfileIntro;
}

export function TestimonialCarousel({ className, data }: ProfileCardProps) {
  const profile = data ?? FALLBACK_PROFILE;
  const socialIcons = buildSocialIcons(profile);
  return (
    <div className={cn("w-full max-w-5xl mx-auto px-4", className)}>
      {/* Desktop layout */}
      <div className="hidden md:flex relative items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-[420px] h-[420px] rounded-3xl overflow-hidden bg-dark-700 flex-shrink-0 ring-1 ring-white/5"
        >
          <img
            src={profile.imageUrl}
            alt={profile.name}
            width={420}
            height={420}
            className="w-full h-full object-cover"
            draggable={false}
            loading="eager"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="bg-dark-800 rounded-3xl border border-white/[0.06] shadow-2xl p-8 ml-[-80px] z-10 max-w-xl flex-1"
        >
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              {profile.name}
            </h2>
            <p className="text-sm font-medium text-gray-500">
              {profile.title}
            </p>
          </div>

          <p className="text-gray-300 text-base leading-relaxed mb-8">
            {profile.description}
          </p>

          <div className="flex space-x-4">
            {socialIcons.map(({ icon: IconComponent, url, label }) =>
              url ? (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center transition-all hover:bg-white/20 hover:scale-105 cursor-pointer"
                  aria-label={label}
                >
                  <IconComponent className="w-[18px] h-[18px] text-gray-300" />
                </a>
              ) : null,
            )}
          </div>
        </motion.div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden max-w-sm mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full aspect-square bg-dark-700 rounded-3xl overflow-hidden mb-6 ring-1 ring-white/5"
        >
          <img
            src={profile.imageUrl}
            alt={profile.name}
            width={400}
            height={400}
            className="w-full h-full object-cover"
            draggable={false}
            loading="eager"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="px-2"
        >
          <h2 className="text-xl font-bold text-white mb-2">
            {profile.name}
          </h2>

          <p className="text-sm font-medium text-gray-500 mb-4">
            {profile.title}
          </p>

          <p className="text-gray-300 text-sm leading-relaxed mb-6">
            {profile.description}
          </p>

          <div className="flex justify-center space-x-4">
            {socialIcons.map(({ icon: IconComponent, url, label }) =>
              url ? (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center transition-all hover:bg-white/20 cursor-pointer"
                  aria-label={label}
                >
                  <IconComponent className="w-[18px] h-[18px] text-gray-300" />
                </a>
              ) : null,
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
