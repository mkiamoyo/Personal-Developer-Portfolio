// Reusable Tailwind skill card (used by Skills page and Home preview)
const SkillCard = ({ category, skills }) => (
  <div className="rounded-2xl border border-slate-200 bg-white/70 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-apc-gold dark:border-white/10 dark:bg-white/5">
    <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">{category}</h3>

    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill}
          className="rounded-md bg-apc-blue/10 px-3 py-1 text-sm font-medium text-apc-blue dark:bg-aurora/15 dark:text-aurora"
        >
          {skill}
        </li>
      ))}
    </ul>
  </div>
)

export default SkillCard