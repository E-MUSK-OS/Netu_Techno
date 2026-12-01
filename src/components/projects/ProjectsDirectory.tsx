"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ProjectItem } from "@/config/projects";
import { FadeIn } from "@/components/shared/Motion";
import { CustomSelect, SelectOption } from "@/components/shared/CustomSelect";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  ExternalLink,
  LayoutGrid,
  Boxes,
  ShoppingBag,
  MessageSquare,
  Users,
} from "lucide-react";

interface ProjectsDirectoryProps {
  projects: ProjectItem[];
}

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const categoryOptions: SelectOption[] = useMemo(() => {
    const categoryIcons: Record<string, React.ReactNode> = {
      All: <LayoutGrid className="w-4 h-4" />,
      "Enterprise ERP & WMS": <Boxes className="w-4 h-4" />,
      "Web Application & E-Commerce": <ShoppingBag className="w-4 h-4" />,
      "SaaS & Messaging Infrastructure": <MessageSquare className="w-4 h-4" />,
      "Enterprise HR & Workplace OS": <Users className="w-4 h-4" />,
    };

    return categories.map((category) => ({
      value: category,
      label: category === "All" ? `All (${projects.length})` : category,
      icon: categoryIcons[category] ?? <Layers className="w-4 h-4" />,
    }));
  }, [categories, projects.length]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Mobile / Small Screen Category Dropdown */}
      <div className="md:hidden max-w-md mx-auto">
        <label htmlFor="projects-category-select" className="sr-only">
          Filter projects by category
        </label>
        <CustomSelect
          id="projects-category-select"
          value={selectedCategory}
          onChange={setSelectedCategory}
          options={categoryOptions}
          placeholder="All Projects"
        />
      </div>

      {/* Desktop Category Filter Navigation */}
      <div className="hidden md:flex flex-wrap items-center justify-center gap-2">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#181F28] text-[#E5C365] shadow-sm border border-slate-800"
                  : "bg-white/90 text-[#273138] border border-[#DFD9CD] hover:bg-[#FAF6EC] hover:border-[#C59B27]/60"
              }`}
            >
              {category}
              {category === "All" && ` (${projects.length})`}
            </button>
          );
        })}
      </div>

      {/* Grid of Projects */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#C59B27]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#273138] tracking-tight">
              {selectedCategory === "All" ? "All Case Studies" : selectedCategory}
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500">
            {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <FadeIn key={project.id} direction="up">
              <article className="card-luxury rounded-2xl p-6 h-full flex flex-col justify-between group card-hairline-gold">
                <div className="space-y-3.5">
                  {/* Category & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#FAF4E4] text-[#8C6D15] border border-[#E8D7A5]">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {project.isInternalDemo ? "Sanitized Spec" : project.status || "Production"}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#273138] group-hover:text-[#8C6D15] transition-colors">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>

                  {/* Key Outcomes (compact) */}
                  <ul className="space-y-1.5 text-xs text-slate-600 pt-1">
                    {project.keyOutcomes.slice(0, 2).map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="pt-3 border-t border-[#DFD9CD] flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-white text-[#273138] border border-[#DFD9CD]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[10px] font-mono text-slate-500 px-1 py-0.5">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Link */}
                <div className="pt-4 mt-5 border-t border-[#DFD9CD] flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-500 truncate">
                    {project.timeline}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-600 hover:text-[#8C6D15] transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3 h-3 text-[#C59B27]" />
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#8C6D15] group-hover:text-[#5F4909] transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
