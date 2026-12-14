import { useState, useMemo, useCallback, useTransition } from 'react'

import ProjectCard from './ProjectCard'
import Modal from './Modal'
import projectsData from '../data/projectsData'

const FILTERS = ['All', ...new Set(projectsData.map((project) => project.category))]

const linkClass = 'font-semibold underline underline-offset-4 hover:opacity-80'

// Adds the GitHub Pages base path and encodes spaces in filenames
const imageSrc = (path) =>
  encodeURI(`${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`)

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [visibleFilter, setVisibleFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [isPending, startTransition] = useTransition()

  // Cached category filter + search (useMemo)
  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()

    return projectsData.filter((project) => {
      const matchesCategory = visibleFilter === 'All' || project.category === visibleFilter
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q))

      return matchesCategory && matchesQuery
    })
  }, [visibleFilter, query])

  const handleFilterChange = useCallback((filter) => {
    setActiveFilter(filter) // urgent: button highlight
    startTransition(() => setVisibleFilter(filter)) // non-blocking: list update
  }, [])

  const handleCloseModal = useCallback(() => setSelectedProject(null), [])

  return (
    <section id="projects">
      <p className="section-label">MY WORK</p>

      <h2 className="section-title">
        Featured <span className="gold-text">Projects.</span>
      </h2>

      <div className="mb-8 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilterChange(filter)}
              aria-pressed={activeFilter === filter}
              className={`rounded-full border px-4 py-2 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora ${
                activeFilter === filter
                  ? 'border-apc-gold bg-apc-gold font-semibold text-slate-900'
                  : 'border-slate-300 bg-white/60 text-slate-700 hover:border-apc-gold dark:border-white/15 dark:bg-white/5 dark:text-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search title or technology..."
          aria-label="Search projects"
          className="w-full rounded-full border border-slate-300 bg-white/70 px-5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-apc-gold focus:ring-2 focus:ring-apc-gold/40 sm:w-72 dark:border-white/15 dark:bg-white/5 dark:text-white"
        />
      </div>

      <div
        className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${
          isPending ? 'opacity-60 transition-opacity' : ''
        }`}
      >
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onSelect={() => setSelectedProject(project)}
            >
              <small className="text-xs tracking-wide text-slate-500 dark:text-slate-400">
                {project.techStack.length} technologies used
              </small>
            </ProjectCard>
          ))
        ) : (
          <p className="col-span-full py-10 text-center text-slate-500">
            No projects match your search.
          </p>
        )}
      </div>

      <Modal isOpen={!!selectedProject} onClose={handleCloseModal} title={selectedProject?.title}>
        {selectedProject && (
          <div className="space-y-3 text-justify leading-relaxed hyphens-auto">
            {selectedProject.image && (
              <img
                src={imageSrc(selectedProject.image)}
                alt={`${selectedProject.title} project preview`}
                className="h-auto max-h-[70vh] w-full rounded-xl bg-black/20 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            )}

            <p>{selectedProject.description}</p>
            <p>
              <strong>Technologies:</strong> {selectedProject.techStack.join(', ')}
            </p>
            <p>
              <strong>Category:</strong> {selectedProject.category}
            </p>

            {selectedProject.programName && (
              <p>
                <strong>Program:</strong> {selectedProject.programName}
              </p>
            )}

            {selectedProject.author && (
              <p>
                <strong>Author:</strong> {selectedProject.author}
              </p>
            )}

            {(selectedProject.github || selectedProject.demo) && (
              <p className="flex flex-wrap gap-5 pt-2 text-left">
                {selectedProject.github && (
                  <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    View Code ↗
                  </a>
                )}
                {selectedProject.demo && (
                  <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {selectedProject.demoLabel ?? 'Live Demo'} ↗
                  </a>
                )}
              </p>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}

export default Projects