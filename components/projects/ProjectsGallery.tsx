"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { QuoteLink } from "@/components/quote/QuoteLink";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { CheckBadge } from "@/components/ui/CheckBadge";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { PROJECT_GROUP_INTROS, PROJECT_SERVICES, type GalleryPhoto, type Project } from "@/config/projects";
import { serviceAreas } from "@/config/service-areas";
import { serviceHref, services } from "@/config/services";
import { BeforeAfter } from "./BeforeAfter";

const serviceName = (slug: string) => services.find((service) => service.slug === slug)?.name ?? slug;
const suburbName = (slug: string) => serviceAreas.find((area) => area.slug === slug)?.name ?? slug;

// Work grouped by service, with a tab per service. Each group shows one
// full-width before/after, the next ones in two columns, then single photos.
// "All projects" shows every group, one after the other.
export function ProjectsGallery({ projects, photos }: { projects: Project[]; photos: GalleryPhoto[] }) {
  const [filter, setFilter] = useState<string | null>(null);

  // Only offer tabs for services that actually have something to show.
  const groups = PROJECT_SERVICES.map((slug) => ({
    slug,
    name: serviceName(slug),
    projects: projects.filter((project) => project.service === slug),
    photos: photos.filter((photo) => photo.service === slug),
  })).filter((group) => group.projects.length > 0 || group.photos.length > 0);

  const visible = filter ? groups.filter((group) => group.slug === filter) : groups;

  return (
    <div>
      {groups.length > 1 && (
        <div role="group" aria-label="Filter projects by service" className="flex flex-wrap gap-2">
          {[{ slug: null, name: "All projects" }, ...groups].map((option) => {
            const active = filter === option.slug;
            return (
              <button
                key={option.slug ?? "all"}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option.slug)}
                className={`h-11 rounded-full border px-5 text-[0.9375rem] font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-primary/15 bg-white text-primary hover:border-primary/40"
                }`}
              >
                {option.name}
              </button>
            );
          })}
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        Showing {filter ? serviceName(filter) : "all projects"}
      </p>

      <div className="mt-12 grid gap-24 lg:mt-16 lg:gap-32">
        {visible.map((group) => (
          <section key={group.slug} aria-labelledby={`${group.slug}-group`}>
            <h2
              id={`${group.slug}-group`}
              className="border-b border-primary/10 pb-5 text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-extrabold leading-tight tracking-[-0.02em]"
            >
              {group.name}
            </h2>
            {PROJECT_GROUP_INTROS[group.slug] && (
              <p className="mt-5 max-w-[60ch] text-lg leading-[1.6]">
                {PROJECT_GROUP_INTROS[group.slug]}{" "}
                <Link
                  href={serviceHref(group.slug)}
                  className="font-semibold text-action underline underline-offset-4 hover:no-underline"
                >
                  About our {group.name.toLowerCase()}
                </Link>
              </p>
            )}

            {group.projects.length > 0 && (
              <div className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2">
                {group.projects.map((project, index) => (
                  <ProjectCard key={project.slug} project={project} wide={index === 0} />
                ))}
              </div>
            )}

            {group.photos.length > 0 && <PhotoGrid group={group} />}
          </section>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-title`} className={`scroll-mt-8 ${wide ? "md:col-span-2" : ""}`}>
      <BeforeAfter
        project={project}
        sizes={wide ? "(min-width: 1280px) 1150px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
        className={wide ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/3]"}
      />

      <div className={`mt-6 ${wide ? "lg:grid lg:grid-cols-12 lg:gap-8" : ""}`}>
        <div className={wide ? "lg:col-span-7" : ""}>
          <p className="text-sm font-semibold text-action">
            {[serviceName(project.service), project.suburb && suburbName(project.suburb), project.date]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h3 id={`${project.slug}-title`} className="mt-2 text-2xl font-bold leading-tight sm:text-[1.75rem]">
            {project.title}
          </h3>
          <p className="mt-3 max-w-[56ch] leading-[1.7]">{project.summary}</p>
        </div>

        <div className={wide ? "mt-6 lg:col-span-5 lg:mt-0" : "mt-6"}>
          <ul className="grid gap-2.5" aria-label="What we did">
            {project.scope.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-primary">
                <span className="mt-0.5">
                  <CheckBadge />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <QuoteLink
            service={project.service}
            trackLocation="projects_page"
            className="group mt-6 inline-flex items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
          >
            Get a quote for {serviceName(project.service)}
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </QuoteLink>
        </div>
      </div>
    </article>
  );
}

// Single photos of finished work: no slider, just the result.
// Masonry columns: each photo keeps its own proportions (portrait or
// landscape), so it is always shown complete, never cropped.
function PhotoGrid({ group }: { group: { slug: string; name: string; photos: GalleryPhoto[] } }) {
  return (
    <div className="mt-20">
      <h3 id={`${group.slug}-photos`} className="text-xl font-bold leading-tight sm:text-2xl">
        More of our work
      </h3>
      <ul aria-labelledby={`${group.slug}-photos`} className="mt-6 gap-6 sm:columns-2 lg:columns-3 lg:gap-8">
        {group.photos.map((photo) => (
          <li key={photo.id} className="mb-6 break-inside-avoid overflow-hidden rounded-media lg:mb-8">
            {photo.image ? (
              <Image
                src={photo.image}
                alt={photo.alt}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                placeholder="blur"
                className="h-auto w-full"
              />
            ) : (
              <PhotoPlaceholder label={`${group.name} photo`} className="aspect-[4/3] w-full" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
