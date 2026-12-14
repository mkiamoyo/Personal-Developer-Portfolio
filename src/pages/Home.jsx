import { useNavigate } from 'react-router-dom'

import Hero from '../components/Hero'
import PreviewSection from '../components/PreviewSection'
import ProjectCard from '../components/ProjectCard'
import SkillCard from '../components/SkillCard'
import GalleryCard from '../components/GalleryCard'
import Reveal from '../components/Reveal'

import skillsData from '../data/skillsData'
import projectsData from '../data/projectsData'
import galleryImages from '../data/galleryData'
import leadershipData from '../data/leadershipData'

import '../components/Gallery.css'

const STATS = [
  { id: 1, value: '2nd', label: 'Year BSIT' },
  { id: 2, value: String(leadershipData.length), label: 'Organizations' },
  { id: 3, value: String(projectsData.length), label: 'Projects' },
  { id: 4, value: String(galleryImages.length), label: 'Photos' }
]

const featuredProjects = projectsData.filter((project) => project.featured).slice(0, 2)

const Home = () => {
  const navigate = useNavigate()

  return (
    <>
      <Hero />

      <div className="stats-strip">
        {STATS.map(({ id, value, label }) => (
          <div className="stat" key={id}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <PreviewSection
        id="about-preview"
        label="01 — GET TO KNOW ME"
        title="Beyond the"
        highlight="Screen."
        to="/about"
        linkText="Read my full story"
      >
        <div className="preview-about">
          <img
            className="preview-photo"
            src={`${import.meta.env.BASE_URL}images/profile.png`}
            alt="Portrait of Mari Krisha Iana Amoyo"
            width="400"
            height="500"
          />

          <p className="hero-description">
            I'm a second-year BS Information Technology student at Asia Pacific College.
            I started out dreaming of Accountancy, then found my own path in technology.
          </p>
        </div>
      </PreviewSection>

      <div className="quote-band">
        <Reveal>
          <p>"Through endless skies, a quiet soul still flies."</p>
        </Reveal>
      </div>

      <PreviewSection
        id="skills-preview"
        label="WHAT I KNOW"
        title="Skills &"
        highlight="Technologies."
        to="/skills"
        linkText="See all skills"
      >
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {skillsData.slice(0, 2).map(({ id, category, skills }) => (
            <SkillCard key={id} category={category} skills={skills} />
          ))}
        </div>
      </PreviewSection>

      <PreviewSection
        id="projects-preview"
        label="MY WORK"
        title="Featured"
        highlight="Projects."
        to="/projects"
        linkText="View all projects"
      >
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onSelect={() => navigate('/projects')}
            />
          ))}
        </div>
      </PreviewSection>

      <PreviewSection
        id="gallery-preview"
        label="MY COLLECTION"
        title="Moments &"
        highlight="Memories."
        to="/gallery"
        linkText="Open the gallery"
      >
        <div className="gallery-grid">
          {galleryImages.slice(0, 3).map((item) => (
            <GalleryCard
              key={item.id}
              {...item}
              onOpen={() => navigate('/gallery')}
            />
          ))}
        </div>
      </PreviewSection>

      <PreviewSection
        id="contact-preview"
        label="GET IN TOUCH"
        title="Contact &"
        highlight="Guestbook."
        to="/contact"
        linkText="Sign my guestbook"
      >
        <p className="hero-description">
          Leave a comment, answer the quick survey, or just say hello.
        </p>
      </PreviewSection>
    </>
  )
}

export default Home