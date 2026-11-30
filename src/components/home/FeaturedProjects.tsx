import React from "react";
import Link from "next/link";
import { featuredProjects, ProjectItem } from "@/config/projects";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeIn } from "@/components/shared/Motion";
import { Button } from "@/components/shared/Button";
import { ArrowRight, Terminal, ExternalLink } from "lucide-react";

export function FeaturedProjects() {
  return (
    <section className="py-14 lg:py-20 bg-[#EFEBE1] border-b border-[#DFD9CD]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Work"
          title="Platforms & Case Studies"
          description="Production systems and custom platforms built by Netu Techno."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProjects.map((project: ProjectItem) => (
            <FadeIn key={project.id} direction="up">
              <article className="card-luxury rounded-2xl p-6 h-full flex flex-col justify-between transition-all duration-300 group card-hairline-gold">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#FAF4E4] text-[#8C6D15] border border-[#E8D7A5]">
                      <Terminal className="w-3 h-3" />
                      <span>{project.category}</span>
                    </span>
                    {project.status && (
                      <span className="text-xs font-mono font-semibold text-slate-500">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#273138] tracking-tight group-hover:text-[#8C6D15] transition-colors">
                    <Link href={`/projects/${project.slug}`} className="hover:underline">
                      {project.name}
                    </Link>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#DFD9CD] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-white text-[#273138] border border-[#DFD9CD]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="text-[11px] font-mono text-slate-500 px-1">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#8C6D15] transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#C59B27]" />
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#181F28] hover:bg-black text-[#E5C365] text-xs font-bold shadow-sm transition-all duration-200 group/link"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            href="/projects"
            variant="secondary"
            size="lg"
            rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
          >
            View All Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
}
