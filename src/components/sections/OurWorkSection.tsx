"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Container } from "@/components/ui/Container";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";

const projects = [
  {
    key: "habteGym",
    image: "/images/habte.jpg",
  },
  {
    key: "starEduTech",
    image: "/images/star.jpg",
  },
  {
    key: "consulting",
    image: "/images/consulting.jpg",
  },
] as const;

export function OurWorkSection() {
  const { t } = useLanguage();
  const {
    eyebrow,
    title,
    description,
    descriptionToggle,
    projects: projectCopy,
  } = t.ourWork;
  const [openProjects, setOpenProjects] = useState<Record<string, boolean>>(
    {}
  );

  const toggleProject = (key: string) => {
    setOpenProjects((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <section className="relative overflow-hidden bg-transparent py-20 text-brand-white sm:py-24 lg:py-28">
      <Container size="wide" className="relative z-10">
        <FadeIn className="max-w-3xl">
          <span className="inline-flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
            <span className="h-px w-9 bg-[#D4AF37]/70" aria-hidden="true" />
            {eyebrow}
          </span>

          <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {description}
          </p>
        </FadeIn>

        <StaggerGroup className="mt-12 grid items-start gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
          {projects.map((project) => {
            const copy = projectCopy[project.key];
            const isOpen = openProjects[project.key] === true;
            const panelId = `project-description-${project.key}`;

            return (
              <StaggerItem key={project.key} className="self-start">
                <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#111111] shadow-[0_24px_60px_-34px_rgba(212,175,55,0.3),0_20px_50px_-30px_rgba(0,0,0,0.8)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D4AF37]/60 hover:shadow-[0_30px_72px_-32px_rgba(212,175,55,0.4),0_24px_60px_-28px_rgba(0,0,0,0.85)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent"
                  />

                  {/* Project photograph in a consistent 2:1 frame, filled with object-cover */}
                  <div className="relative aspect-[2/1] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={copy.imageAlt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                    />

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <span
                        aria-hidden="true"
                        className="mb-3 block h-px w-10 bg-[#D4AF37]"
                      />
                      <h2 className="font-heading text-lg font-bold leading-snug text-white sm:text-xl lg:text-[1.35rem]">
                        {copy.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        {(copy.headline || copy.subtitle) && (
                          <div className="mb-4">
                            {copy.headline && (
                              <p className="font-heading text-sm font-bold leading-snug text-white">
                                {copy.headline}
                              </p>
                            )}
                            {copy.subtitle && (
                              <p className="mt-1.5 text-[0.78rem] font-medium leading-relaxed text-[#D4AF37]">
                                {copy.subtitle}
                              </p>
                            )}
                          </div>
                        )}

                        <p className="whitespace-pre-line text-sm leading-[1.7] text-[#A1A1AA]">
                          {copy.description}
                        </p>

                        {copy.highlights && copy.highlights.length > 0 && (
                          <ul className="mt-5 grid gap-2.5 border-t border-white/10 pt-5">
                            {copy.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-[#D4D4D4]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#D4AF37]"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleProject(project.key)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 px-5 py-2.5 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#FFD700] transition-colors duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] sm:w-auto sm:self-start"
                    >
                      <span>
                        {isOpen
                          ? descriptionToggle.hide
                          : descriptionToggle.show}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
