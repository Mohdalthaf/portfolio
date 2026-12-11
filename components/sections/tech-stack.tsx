"use client";

import dynamic from "next/dynamic";
import type { BentoCardProps } from "@/components/MagicBento";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { SkillIcon } from "@/components/skill-icon";
import {
  getAllTechStackSkills,
  techStackCategories,
} from "@/lib/assets";
import { SectionHeading } from "./section-heading";

const MagicBento = dynamic(() => import("@/components/MagicBento"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden
      className="min-h-[320px] w-full rounded-[20px] border border-white/10 bg-black/30"
    />
  ),
});

const CARD_COLOR = "rgba(10, 10, 14, 0.55)";

function BentoSkillGrid({ skills }: { skills: readonly string[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
      {skills.map((skill) => (
          <div
            key={skill}
            className="flex flex-col items-center gap-1.5 rounded-lg border border-white/6 bg-black/20 px-2 py-2.5 text-center"
          >
            <SkillIcon skill={skill} className="h-5 w-5" />
            <span className="text-[10px] leading-tight text-white/70">{skill}</span>
          </div>
        ))}
    </div>
  );
}

function buildTechStackBentoCards(): BentoCardProps[] {
  return techStackCategories.map((category) => ({
    color: CARD_COLOR,
    title: category.title,
    description: category.description,
    content: <BentoSkillGrid skills={category.skills} />,
  }));
}

const techLogos: LogoItem[] = getAllTechStackSkills().map((skill) => ({
  title: skill,
  ariaLabel: skill,
  node: (
    <span className="flex items-center gap-2.5 text-white/45 transition-colors duration-300 hover:text-white">
      <SkillIcon
        skill={skill}
        className="h-5 w-5"
        deviconClassName="text-xl leading-none"
      />
      <span className="whitespace-nowrap text-sm font-medium">{skill}</span>
    </span>
  ),
}));

function MarqueeStrip() {
  return (
    <div className="relative mt-16 overflow-hidden border-y border-white/6 py-5">
      <LogoLoop
        logos={techLogos}
        speed={60}
        gap={40}
        logoHeight={24}
        pauseOnHover
        scaleOnHover
        fadeOut
        // Dragging would capture the pointer and fight page scrolling.
        draggable={false}
        ariaLabel="Technologies I work with"
      />
    </div>
  );
}

export function TechStack() {
  return (
    <section className="relative overflow-hidden border-t border-white/5 pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-10">
        <SectionHeading
          className="max-w-2xl"
          eyebrow="Tech Stack"
          title="Tools of"
          titleMuted="the craft."
          description="The languages, frameworks, and tools I reach for when building products that need to look sharp and hold up in production."
        />

        <div className="mt-14 w-full">
          <MagicBento
            cards={buildTechStackBentoCards()}
            fullWidth
            gridLayout="tech-stack"
            textAutoHide={false}
            enableStars
            enableSpotlight
            enableBorderGlow={true}
            enableTilt
            enableMagnetism
            clickEffect
            spotlightRadius={400}
            particleCount={12}
            glowColor="255, 45, 85"
            disableAnimations={false}
          />
        </div>

        <MarqueeStrip />
      </div>
    </section>
  );
}
