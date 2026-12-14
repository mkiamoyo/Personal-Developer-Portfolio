// Tailwind-styled project card. Supports GitHub / Live Demo links.
// Data shape (projectsData.js): { id, title, category, description, techStack: [], github, demo }
const linkClass =
  'text-sm font-semibold text-apc-blue underline-offset-4 hover:underline dark:text-aurora'

const ProjectCard = ({
  title,
  description,
  techStack = [],
  category,
  github,
  demo,
  onSelect,
  featured = false,
  children
}) => {
  if (!title || !description) {
    return null
  }

  return (
    <article
      className={`flex flex-col gap-3 rounded-2xl border bg-white/70 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 dark:bg-white/5 ${
        featured
          ? 'border-apc-gold shadow-[0_0_32px_rgba(72,214,176,0.18)]'
          : 'border-slate-200 dark:border-white/10'
      }`}
    >
      <span
        className={`w-fit rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
          featured
            ? 'bg-apc-gold text-slate-900'
            : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200'
        }`}
      >
        {featured ? '★ Featured' : category}
      </span>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {description}
      </p>

      <ul className="flex flex-wrap gap-2">
        {techStack.length > 0 ? (
          techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-apc-blue/10 px-2.5 py-1 text-xs font-medium text-apc-blue dark:bg-aurora/15 dark:text-aurora"
            >
              {tech}
            </li>
          ))
        ) : (
          <li className="text-xs text-slate-500">No technologies listed</li>
        )}
      </ul>

      {children}

      <div className="mt-2 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onSelect?.(title)}
          aria-label={`View details about ${title}`}
          className="rounded-lg bg-apc-gold px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora"
        >
          View Details ↗
        </button>

        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>
            GitHub ↗
          </a>
        )}
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Live Demo ↗
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard