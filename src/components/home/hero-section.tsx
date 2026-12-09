import Link from "next/link";
import {
  ArrowDown,
  Download,
  MapPin,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";

import { RootContainer } from "@/components/layout/root-container";
import { getButtonLinkClassName } from "@/components/ui/link-styles";
import { profileContent } from "@/data/profile";
import { siteConfig } from "@/data/site-config";

const heroSocialLinks = [
  {
    ...siteConfig.socialLinks.github,
    icon: FaGithub,
  },
  {
    ...siteConfig.socialLinks.linkedin,
    icon: FaLinkedinIn,
  },
] as const;

export function HeroSection() {
  return (
    <div data-section="home" className="bg-background text-foreground">
      <RootContainer className="flex min-h-[inherit] flex-col justify-between gap-8 py-8 sm:py-10 lg:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Personal portfolio
          </p>

          <p className="inline-flex max-w-lg items-start gap-2 self-start rounded-control border border-border bg-surface px-4 py-2 text-sm leading-6 text-muted-foreground">
            <span
              aria-hidden="true"
              className="mt-2 size-2 shrink-0 rounded-full bg-accent"
            />
            <span>{profileContent.availability}</span>
          </p>
        </div>

        <div className="min-w-0">
          <p className="mb-5 text-base text-muted-foreground">
            Hello, I&apos;m
          </p>

          <h1 className="break-words text-balance text-[clamp(3.5rem,9vw,9.5rem)] leading-[0.92] font-semibold tracking-[-0.065em] [overflow-wrap:anywhere]">
            {siteConfig.name}
          </h1>

          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-16">
            <p className="max-w-xl break-words text-[clamp(1.25rem,2.2vw,2.25rem)] leading-tight font-medium tracking-tight [overflow-wrap:anywhere]">
              {siteConfig.headline}
            </p>

            <p className="max-w-xl break-words text-base leading-8 text-muted-foreground [overflow-wrap:anywhere] sm:text-lg">
              {profileContent.heroSummary}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#projects"
              className={getButtonLinkClassName({
                variant: "primary",
                radius: "full",
              })}
            >
              <span>View Projects</span>
              <ArrowDown aria-hidden="true" className="size-4 shrink-0" />
            </Link>

            <a
              href={siteConfig.cvUrl}
              download
              className={getButtonLinkClassName({
                variant: "secondary",
                radius: "full",
              })}
            >
              <Download aria-hidden="true" className="size-4 shrink-0" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground lg:justify-end">
            {heroSocialLinks.map((socialLink) => {
              const Icon = socialLink.icon;

              return (
                <a
                  key={socialLink.label}
                  href={socialLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-control transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  <span>{socialLink.label}</span>
                </a>
              );
            })}

            <span className="inline-flex min-w-0 items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              <span className="break-words [overflow-wrap:anywhere]">
                {siteConfig.location}
              </span>
            </span>
          </div>
        </div>
      </RootContainer>
    </div>
  );
}
