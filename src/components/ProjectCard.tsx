
import { useEffect, useState } from 'react'
import { Github, ChevronRight, X } from 'lucide-react'
import type { Project } from '../data/resume'
import PipelineDiagram from './PipelineDiagram'
import BPEDemo from './BPEDemo'
import PatientDeploymentDemo from './PatientDeploymentDemo'
import TriageDemo from './TriageDemo'

export default function ProjectCard({
  project,
}: {
  project: Project
}) {
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!expanded) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [expanded])

  const hasDemo = [
    'gpt-tokenizer',
    'patient-data-management',
    'triage',
  ].includes(project.id)

  return (
    <>
      {/* Compact project card */}
      <article className="group flex flex-col h-full border border-line rounded-2xl bg-canvas-surface/40 hover:border-signal/50 transition-colors duration-200">
        <div className="p-5 sm:p-6 flex flex-col flex-1">
          {project.tag && (
            <p className="font-mono text-[10px] uppercase tracking-wider text-signal mb-3">
              {project.tag}
            </p>
          )}

          <h3 className="font-display text-xl text-ink mb-3 group-hover:text-signal transition-colors">
            {project.title}
          </h3>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 rounded-full border border-line font-mono text-[10px] text-ink-dim"
              >
                {tech}
              </span>
            ))}
          </div>

          <ul className="space-y-2 mb-5">
            {project.points.slice(0, 2).map((point) => (
              <li
                key={point}
                className="text-sm text-ink-dim leading-relaxed line-clamp-2"
              >
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-4 border-t border-line flex items-center justify-between gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs text-ink-dim hover:text-signal transition-colors"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <Github size={14} />
                GitHub
              </a>
            ) : (
              <span className="text-xs text-ink-faint">Project</span>
            )}

            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-signal transition-colors"
            >
              Explore
              <ChevronRight
                size={14}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </button>
          </div>
        </div>
      </article>

      {/* Detailed project overlay */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setExpanded(false)
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${project.id}`}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-line bg-canvas shadow-2xl"
          >
            {/* Dialog header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 sm:p-7 border-b border-line bg-canvas">
              <div>
                {project.tag && (
                  <p className="font-mono text-[10px] uppercase tracking-wider text-signal mb-2">
                    {project.tag}
                  </p>
                )}

                <h3
                  id={`project-title-${project.id}`}
                  className="font-display text-2xl sm:text-3xl text-ink"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close project details"
                className="shrink-0 rounded-lg p-2 text-ink-dim hover:text-ink hover:bg-canvas-surface transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Full project information */}
            <div className="p-5 sm:p-7 space-y-7">
              <div>
                <h4 className="font-mono text-xs text-ink-faint mb-3">
                  TECHNOLOGY STACK
                </h4>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full border border-line font-mono text-xs text-ink-dim"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs text-ink-faint mb-3">
                  IMPLEMENTATION & DETAILS
                </h4>

                <ul className="space-y-3">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-ink-dim leading-relaxed pl-4 border-l border-line"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                {project.note && (
                  <p className="mt-5 text-xs text-ink-faint leading-relaxed">
                    Note: {project.note}
                  </p>
                )}
              </div>

              <div>
                <h4 className="font-mono text-xs text-ink-faint mb-4">
                  ARCHITECTURE & WORKFLOW
                </h4>

                <div className="bg-canvas-surface/50 rounded-xl border border-line p-4 sm:p-6 overflow-x-auto">
                  <PipelineDiagram steps={project.diagram} />
                </div>
              </div>

              {project.id === 'gpt-tokenizer' && (
                <div className="border-t border-line pt-6">
                  <h4 className="font-mono text-xs text-ink-faint mb-4">
                    INTERACTIVE · BYTE-PAIR MERGING
                  </h4>
                  <BPEDemo />
                </div>
              )}

              {project.id === 'patient-data-management' && (
                <div className="border-t border-line pt-6">
                  <h4 className="font-mono text-xs text-ink-faint mb-4">
                    LIVE PROJECT PREVIEW
                  </h4>
                  <PatientDeploymentDemo />
                </div>
              )}

              {project.id === 'triage' && (
                <div className="border-t border-line pt-6">
                  <h4 className="font-mono text-xs text-ink-faint mb-4">
                    LIVE PROJECT PREVIEW
                  </h4>
                  <TriageDemo />
                </div>
              )}

              <div className="pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm text-ink hover:border-signal hover:text-signal transition-colors"
                  >
                    <Github size={16} />
                    View source code
                  </a>
                ) : (
                  <span className="text-xs text-ink-faint">
                    Source code not linked
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="text-sm text-ink-dim hover:text-ink transition-colors"
                >
                  Close details
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
