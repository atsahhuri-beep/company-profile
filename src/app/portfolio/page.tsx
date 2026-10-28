
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Navbar from "@/components/Navbar";
import {
  portfolioCategories,
  portfolioProjects,
} from "@/data/portfolio";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] =
    useState<string>("All Projects");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") {
      return portfolioProjects;
    }

    return portfolioProjects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5ef] text-[#203e2d]">
      <Navbar />

      {/* PAGE HEADER */}
      <section className="pb-12 pt-36 md:pb-16 md:pt-44">
        <div className="container-custom">
          <div className="flex flex-col gap-8 border-b border-[#31563d]/15 pb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#31563d]">
                PORTFOLIO / SELECTED WORKS
              </p>

              <h1 className="text-[clamp(56px,8vw,120px)] font-semibold leading-[0.95] tracking-[-0.075em]">
                Our Works
                <span className="text-[#8a9a89]">.</span>
              </h1>
            </div>

            <p className="max-w-md text-sm leading-[1.9] text-[#667064] md:text-base">
              Explore our projects, creative collaborations,
              and memorable experiences.
              Every project tells a story of creativity,
              collaboration, and thoughtful execution.
            </p>
          </div>
        </div>
      </section>

      {/* PORTFOLIO CONTENT */}
      <section className="pb-20 md:pb-24">
        <div className="container-custom">

          {/* CATEGORY FILTER */}
          <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {portfolioCategories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`cursor-pointer border px-4 py-2.5 text-xs font-medium transition-all duration-300 ${
                      isActive
                        ? "border-[#31563d] bg-[#31563d] text-white"
                        : "border-[#31563d]/20 bg-transparent text-[#31563d] hover:border-[#31563d] hover:bg-[#31563d]/5"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="whitespace-nowrap text-xs font-medium text-[#819080]">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1
                ? "Project"
                : "Projects"}
            </p>
          </div>

          {/* PROJECT GRID */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
              {filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/portfolio/${project.slug}`}
                  className="group block"
                >
                  {/* IMAGE */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e6e6de]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                    <div className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#f8f5ef] text-[#203e2d] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  {/* PROJECT INFORMATION */}
                  <div className="flex items-start justify-between gap-4 pt-5">
                    <div>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#819080]">
                        {project.category}
                      </p>

                      <h2 className="text-xl font-semibold tracking-[-0.04em] transition-colors duration-300 group-hover:text-[#648168] md:text-2xl">
                        {project.title}
                      </h2>

                      <p className="mt-3 max-w-sm text-[13px] leading-[1.75] text-[#667064]">
                        {project.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="mt-1 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 items-center justify-center border border-[#31563d]/15">
              <p className="text-sm text-[#667064]">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER — CTA REMOVED */}
      <footer className="bg-[#203e2d] py-8 text-white">
        <div className="container-custom flex flex-col gap-3 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} CV. Gudang Kreasi Mandiri.
            All rights reserved.
          </p>

          <p>Your Vision. Our Creation.</p>
        </div>
      </footer>
    </main>
  );
}
