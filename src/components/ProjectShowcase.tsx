"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";
import { Arrow } from "@/components/Arrow";
import { ProjectPreview } from "@/components/ProjectPreview";

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  function selectProject(index: number, source: "focus" | "pointer" | "click") {
    if (index === activeIndex && source !== "click") return;
    setActiveIndex(index);
    trackEvent("project_focus", { project: projects[index].id, source });
  }

  return (
    <div className="work-layout">
      <div className="project-index" role="list" aria-label="Featured projects">
        {projects.map((project, index) => (
          <article className="project-row" role="listitem" key={project.id}>
            <button
              type="button"
              className="project-row__button"
              aria-pressed={index === activeIndex}
              aria-controls="active-project-preview"
              onMouseEnter={() => selectProject(index, "pointer")}
              onFocus={() => selectProject(index, "focus")}
              onClick={() => selectProject(index, "click")}
            >
              <span className="project-row__number">{project.number}</span>
              <span className="project-row__title">
                <strong>{project.title}</strong>
                <small>{project.category}</small>
              </span>
              <span className="project-row__platform">{project.platform}</span>
              <Arrow />
            </button>
            <div className="project-row__mobile-preview">
              <ProjectPreview project={project} />
              <div className="project-row__mobile-copy">
                <p>{project.summary}</p>
                <p>{project.detail}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="work-preview" id="active-project-preview" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.65, 0, 0.35, 1] }}
          >
            <ProjectPreview project={activeProject} />
            <div className="work-preview__copy">
              <div>
                <span className="work-preview__number">{activeProject.number}</span>
                <h3>{activeProject.title}</h3>
                <p className="work-preview__summary">{activeProject.summary}</p>
              </div>
              <div>
                <p>{activeProject.detail}</p>
                <ul aria-label={`${activeProject.title} technologies`}>
                  {activeProject.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
