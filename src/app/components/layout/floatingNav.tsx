"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Sections } from "@/app/types/sections";
import { ChevronUp } from "lucide-react";

type FloatingNavProps = {
  sections: Sections;
  mobileLayout: "dropdown" | "inline";
};
export default function FloatingNav({
  sections,
  mobileLayout,
}: FloatingNavProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [actionButtonsVisible, setActionButtonsVisible] =
    useState<boolean>(true);
  const [isFooterVisible, setIsFooterVisible] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            window.history.replaceState(
              window.history.state,
              "",
              `#${entry.target.id}`,
            );
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
      },
    );
    //removes active section when top section is visible
    const topElement = document.getElementById("hero");
    if (topElement) observer.observe(topElement);

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const buttons = document.getElementById("action-buttons");

    if (!buttons) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setActionButtonsVisible(!(entry.boundingClientRect.bottom <= 0));
        });
      },
      {
        threshold: 0,
      },
    );

    observer.observe(buttons);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const footer = document.getElementById("back-to-top");

    if (!footer) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting);
    });

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const isNavigationVisible = !actionButtonsVisible && !isFooterVisible;

  return (
    <header
      className={`  fixed bottom-[calc(1rem+env(safe-area-inset-bottom))]
left-1/2 z-50
sm:bottom-auto sm:top-4
  -translate-x-1/2
  rounded-full
  border border-white/20
  bg-[linear-gradient(135deg,rgba(255,255,255,0.17)_0%,rgba(40,40,58,0.65)_30%,rgba(28,27,49,0.65)_65%,rgba(110,80,220,0.30)_100%)]
  px-1.5 py-1.5 sm:px-6 sm:py-1
  shadow-[0_8px_40px_rgba(0,0,0,0.4)]
  backdrop-blur-3xl
  ${
    isNavigationVisible
      ? "translate-y-0 opacity-100"
      : "translate-y-[calc(100%+4rem)] sm:-translate-y-[calc(100%+4rem)] opacity-0 pointer-events-none"
  }
  transition- duration-300 ease-in-out motion-reduce:transition-none
  ${mobileLayout === "inline" ? "" : "w-[calc(100%-8rem)] max-w-3xl lg:w-auto"}
  `}
    >
      <nav
        className="mx-auto w-full max-w-3xl  flex items-center justify-between"
        aria-label="Primary"
      >
        <div className="flex shrink-0 items-center">
          <Link
            href="/#hero"
            className="flex shrink-0 items-center px-1.5 py-1 sm:px-2 sm:py-2 "
            onClick={() => {
              document.getElementById("hero")?.scrollIntoView();
            }}
          >
            <Image
              src="/di-logo.svg"
              alt=""
              width={242}
              height={100}
              className="h-6 w-[58px] max-w-none shrink-0 sm:h-7 sm:w-[68px]"
            />
          </Link>
          <div className="mx-0.5 h-5 w-px sm:mx-1 sm:h-6 bg-white/20" />
        </div>
        {mobileLayout === "inline" ? (
          <ul className="flex items-center gap-0.5 sm:gap-1 text-sm font-medium text-foreground/60 sm:text-base">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={activeSection === id ? "location" : undefined}
                  className={`
            rounded-full min-h-11 px-1.5 sm:px-4 py-3 text-xs sm:text-sm font-semibold
            transition-colors duration-200
            whitespace-nowrap
            ${
              activeSection === id
                ? "bg-accent/20 text-accent font-bold"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            }
          `}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex items-center">
            <details className="relative lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
                {sections.find(({ id }) => id === activeSection)?.label ??
                  "Sections"}
                <ChevronUp className="size-4 shrink-0" aria-hidden="true" />
              </summary>
              <ul className="absolute right-0 z-20 bottom-full mb-2 min-w-40 rounded-xl border border-white/10 bg-[#17161f] py-2 shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:bottom-auto sm:mb-0 sm:mt-2">
                {sections.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      onClick={(e) => {
                        e.currentTarget
                          .closest("details")
                          ?.removeAttribute("open");
                      }}
                      href={`#${id}`}
                      className="flex min-h-11 items-center px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            <ul className="hidden lg:flex items-center gap-0.5 sm:gap-1 text-sm font-medium text-foreground/60 sm:text-base">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={activeSection === id ? "location" : undefined}
                    className={`
            rounded-full min-h-11 px-1.5 sm:px-4 py-3 text-xs sm:text-sm font-semibold
            transition-colors duration-200
            whitespace-nowrap
            ${
              activeSection === id
                ? "bg-accent/20 text-accent font-bold"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            }
          `}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
