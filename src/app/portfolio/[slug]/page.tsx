
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import { portfolioProjects } from "@/data/portfolio";

type ProjectDetailProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailProps) {
  const { slug } = await params;

  const projectIndex = portfolioProjects.findIndex(
    (item) => item.slug === slug
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = portfolioProjects[projectIndex];

  const nextProject =
    portfolioProjects[
      (projectIndex + 1) % portfolioProjects.length
    ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5ef] text-[#203e2d]">
      <Navbar />

      {/* PROJECT HEADER */}
      <section className="pb-10 pt-32 md:pb-14 md:pt-40">
        <div className="container-custom">
          <Link
            href="/portfolio"
            className="group mb-12 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#667064] transition-colors hover:text-[#31563d]"
          >
            <ArrowLeft
              size={17}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Portfolio
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#31563d]">
                PORTFOLIO / {project.category}
              </p>

              <h1 className="max-w-5xl text-[clamp(44px,6vw,90px)] font-semibold leading-[1.02] tracking-[-0.065em]">
                {project.title}
                <span className="text-[#8a9a89]">.</span>
              </h1>
            </div>

            <p className="max-w-sm text-sm leading-[1.9] text-[#667064] md:text-base">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="w-full">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e6e6de] sm:aspect-[16/8]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* PROJECT INFORMATION */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="grid gap-12 border-b border-[#31563d]/15 pb-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#31563d]">
                PROJECT OVERVIEW
              </p>

              <h2 className="text-[clamp(32px,4vw,54px)] font-semibold leading-[1.1] tracking-[-0.055em]">
                Behind the
                <br />
                Experience.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base leading-[1.95] text-[#667064] md:text-lg">
                {project.description}
              </p>

              <div className="mt-10 grid gap-6 border-t border-[#31563d]/15 pt-8 sm:grid-cols-3">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#819080]">
                    SERVICE
                  </p>

                  <p className="text-sm font-semibold">
                    {project.category}
                  </p>
                </div>

                {project.client && (
                  <div>
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#819080]">
                      CLIENT
                    </p>

                    <p className="text-sm font-semibold">
                      {project.client}
                    </p>
                  </div>
                )}

                {project.year && (
                  <div>
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#819080]">
                      YEAR
                    </p>

                    <p className="text-sm font-semibold">
                      {project.year}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOCUMENTATION */}
      <section className="pb-20 md:pb-28">
        <div className="container-custom">
          <div className="mb-10">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#31563d]">
              PROJECT DOCUMENTATION
            </p>

            <h2 className="text-[clamp(34px,5vw,60px)] font-semibold tracking-[-0.06em]">
              The Gallery.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-[1.8] text-[#667064]">
              A visual look into the project and its
              creative execution.
            </p>
          </div>

          {/* Temporary preview until actual project media is added */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#e6e6de]">
              <Image
                src={project.image}
                alt={`${project.title} - documentation`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="relative aspect-[4/3] overflow-hidden bg-[#e6e6de]">
              <Image
                src={project.image}
                alt={`${project.title} - project preview`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <p className="mt-5 text-xs text-[#819080]">
            Additional project photos and videos will
            be added when documentation is available.
          </p>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="border-t border-[#31563d]/15 py-12 md:py-16">
        <div className="container-custom">
          <Link
            href={`/portfolio/${nextProject.slug}`}
            className="group flex items-center justify-between gap-6"
          >
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#819080]">
                NEXT PROJECT
              </p>

              <h2 className="text-[clamp(25px,4vw,48px)] font-semibold tracking-[-0.055em] transition-colors group-hover:text-[#648168]">
                {nextProject.title}
              </h2>
            </div>

            <ArrowRight
              size={28}
              className="shrink-0 transition-transform group-hover:translate-x-2"
            />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#203e2d] py-8 text-white">
        <div className="container-custom flex flex-col gap-3 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} CV. Gudang Kreasi Mandiri.
            All rights reserved.
          </p>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            Explore All Projects
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </footer>
    </main>
  );
}
