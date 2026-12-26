"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "featured-work", label: "Work" },
  { id: "about-me", label: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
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
            if (
              sections.map((section) => section.id).includes(entry.target.id)
            ) {
              window.history.replaceState(
                window.history.state,
                "",
                `#${entry.target.id}`,
              );
            } else {
              window.history.replaceState(
                window.history.state,
                "",
                window.location.pathname,
              );
            }
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
      },
    );
    //removes active section when top section is visible
    const topElement = document.getElementById("top");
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
  w-
  `}
    >
      <nav
        className="mx-auto w-full max-w-3xl  flex items-center justify-between"
        aria-label="Primary"
      >
        <Link
          href="#top"
          className="text-lg px-2 py-2 sm:text-3xl sm:px-6 sm:py-3 font-bold"
        >
          DI<span className="text-accent">.</span>
        </Link>
        <div className="mx-0.5 h-5 w-px sm:mx-1 sm:h-6 bg-white/20" />
        <ul className="flex items-center gap-0.5 sm:gap-1 text-sm font-medium text-foreground/60 sm:text-base">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                className={`
            rounded-full min-h-11	px-2.5 sm:px-4 py-3 text-xs sm:text-sm font-semibold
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
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
