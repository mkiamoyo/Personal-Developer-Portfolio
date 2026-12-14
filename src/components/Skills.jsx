/* eslint-disable react-refresh/only-export-components */
import SkillCard from './SkillCard'
import skillsData from '../data/skillsData'
import withLogger from '../hoc/withLogger'

const Skills = () => (
  <section id="skills">
    <p className="section-label">WHAT I KNOW</p>

    <h2 className="section-title">
      Skills & <span className="gold-text">Technologies.</span>
    </h2>

    <p className="hero-description">
      A collection of programming languages, technologies, and
      tools I have explored and used through academic activities,
      projects, and hands-on learning experiences.
    </p>

    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skillsData.map(({ id, category, skills }) => (
        <SkillCard key={id} category={category} skills={skills} />
      ))}
    </div>
  </section>
)

export default withLogger(Skills, 'Skills')