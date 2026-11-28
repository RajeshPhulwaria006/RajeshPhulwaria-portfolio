import { projects } from '../data/resume'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-28 border-t border-line"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl text-ink mb-3">
              Featured Projects
            </h2>
            <p className="text-ink-dim max-w-md">
              Built from first principles. Explore the implementation,
              experiments, and interactive demos.
            </p>
          </div>

          <span className="font-mono text-xs text-ink-faint">
            {projects.length} projects
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
