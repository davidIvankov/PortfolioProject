import { ExternalLink, Mail } from "lucide-react";
import RevealOnScroll from "@/components/ui/revealOnScroll";
import CopyEmailButton from "./copyEmailButton";
import { socialLinks } from "@/app/data/socialLInks";
import Link from "next/link";

export default function Contact() {
  const EMAIL = "david.ivankov@gmail.com";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="w-full">
      <div
        className="mx-auto flex w-full max-w-7xl flex-col
          items-start
          px-4 py-12
          sm:px-12
          md:py-16
          lg:px-12 lg:py-24"
      >
        <div
          className="grid w-full grid-cols-1 gap-10
            md:grid-cols-2 md:items-stretch md:gap-12
            lg:gap-16"
        >
          <div className="flex min-w-0 flex-col items-start">
            <p
              className="bg-linear-to-r
                from-indigo-500 via-indigo-400 to-violet-300
                bg-clip-text text-transparent
                text-sm font-semibold uppercase tracking-widest"
            >
              CONTACT
            </p>

            <RevealOnScroll className="pb-8 lg:pb-10">
              <h2
                id="contact-heading"
                className="mt-2 pb-4
                  text-4xl font-semibold leading-tight tracking-tighter
                  sm:text-5xl
                  lg:text-6xl"
              >
                Let&apos;s work together
                <span className="text-indigo-500">.</span>
              </h2>

              <p
                className="text-base font-normal leading-relaxed
                  text-zinc-400
                  sm:text-lg
                  lg:text-xl"
              >
                I&apos;m currently looking for full-stack developer
                opportunities. If you&apos;re hiring or would like to discuss
                one of my projects, I&apos;d love to hear from you.
              </p>
            </RevealOnScroll>

            <p className="mb-6 flex items-center gap-2 text-sm text-zinc-200 sm:text-base">
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full bg-emerald-400
                  shadow-[0_0_10px_rgba(52,211,153,0.7)]"
              />
              Open to opportunities
            </p>

            <div className="flex w-full flex-col gap-3 lg:flex-row lg:gap-4">
              <Link
                href={`mailto:${EMAIL}`}
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2
                  rounded-xl bg-indigo-600 px-5 py-3
                  text-sm font-semibold text-white
                  transition-colors hover:bg-indigo-500
                  sm:text-base"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {EMAIL}
              </Link>
              <CopyEmailButton email={EMAIL} />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center">
            <ul className="flex w-full flex-col gap-4">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4
                      rounded-2xl border border-white/10
                      bg-[#1D1B28]/60 p-5
                      transition-colors duration-200
                      hover:border-violet-400/40 hover:bg-[#1D1B28]"
                  >
                    <span
                      className="flex size-11 shrink-0 items-center justify-center
                        rounded-xl bg-indigo-600/20 text-indigo-300"
                    >
                      <link.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-lg font-semibold text-zinc-100">
                          {link.name}
                        </span>
                        <ExternalLink
                          className="size-4 shrink-0 text-zinc-400
                            transition-colors group-hover:text-violet-300"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-zinc-400 sm:text-base">
                        {link.description}
                      </span>
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
