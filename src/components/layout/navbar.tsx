import Link from "next/link";
import { Download } from "lucide-react";

import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { RootContainer } from "@/components/layout/root-container";
import { getButtonLinkClassName } from "@/components/ui/link-styles";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { siteConfig } from "@/data/site-config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 isolate">
      <RootContainer className="py-3">
        <div className="flex h-14 items-center justify-between gap-3 rounded-full border border-border bg-surface/95 px-3 shadow-soft backdrop-blur-xl sm:px-4">
          <Link
            href="/#home"
            aria-label={`${siteConfig.name} homepage`}
            className="inline-flex min-w-0 items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">
              {siteConfig.initials}
            </span>

            <span className="hidden truncate text-sm font-semibold tracking-tight sm:block">
              {siteConfig.name}
            </span>
          </Link>

          <DesktopNavigation />

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            <a
              href={siteConfig.cvUrl}
              download
              className={`hidden whitespace-nowrap sm:inline-flex ${getButtonLinkClassName(
                {
                  radius: "full",
                  size: "sm",
                  variant: "primary",
                },
              )}`}
            >
              <Download aria-hidden="true" className="size-4 shrink-0" />
              <span>Download CV</span>
            </a>

            <MobileNavigation />
          </div>
        </div>
      </RootContainer>
    </header>
  );
}
