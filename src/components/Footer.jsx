import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/mkiamoyo', Icon: FiGithub },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mkiamoyo', Icon: FiLinkedin },
  { id: 'email', label: 'Email', href: 'mailto:mcamoyo2@student.apc.edu.ph', Icon: FiMail }
]

const Footer = () => (
  <footer className="mt-20 flex flex-col items-center gap-4 border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-600 dark:border-white/10 dark:text-slate-300 sm:flex-row sm:justify-between sm:text-left">
    <div className="space-y-1">
      <p>© {new Date().getFullYear()} Mari Krisha Iana Amoyo. All Rights Reserved.</p>
      <p>
        <Link to="/credits" className="underline-offset-4 hover:underline">
          Resources &amp; Credits
        </Link>
      </p>
    </div>

    <ul className="flex items-center gap-3">
      {SOCIALS.map(({ id, label, href, Icon }) => (
        <li key={id}>
          <a
            href={href}
            target={id === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-lg transition hover:border-apc-gold hover:text-apc-gold dark:border-white/20"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  </footer>
)

export default Footer