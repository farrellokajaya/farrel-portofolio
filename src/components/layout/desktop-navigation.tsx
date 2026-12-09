"use client";

import Link from "next/link";

import { navigationItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { handleSameSectionNavigation } from "@/lib/section-navigation";

export function DesktopNavigation() {
  const activeSection = useActiveSection();

  return (
    <nav
      className="hidden xl:block"
      aria-label="Primary navigation"
    >
      <ul className="flex items-center gap-1">
        {navigationItems.map((item) => {
          const isActive =
            activeSection === item.sectionId;

          return (
            <li key={item.sectionId}>
              <Link
                href={item.href}
                onClick={(event) => {
                  handleSameSectionNavigation(
                    event,
                    item.sectionId,
                  );
                }}
                aria-current={
                  isActive
                    ? "location"
                    : undefined
                }
                className={[
                  "inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors 2xl:px-4",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-background hover:text-foreground",
                ].join(" ")}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}