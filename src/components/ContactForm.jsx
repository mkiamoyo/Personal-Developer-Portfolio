import { useState, useRef, useId, forwardRef } from 'react'

const EMPTY_FORM = {
  name: '',
  email: '',
  category: '',
  rating: '',
  message: '',
  subscribe: false
}

const RATINGS = ['Excellent', 'Good', 'Needs improvement']

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white/80 px-4 py-3 text-slate-900 outline-none transition focus:border-apc-gold focus:ring-2 focus:ring-apc-gold/40 aria-[invalid=true]:border-red-500 dark:border-white/15 dark:bg-white/5 dark:text-white'
const labelClass =
  'mb-2 block text-xs font-semibold uppercase tracking-widest text-apc-blue dark:text-aurora'
const errorClass = 'mt-2 text-sm text-red-600 dark:text-red-400'

// Client-side validation
const validate = ({ name, email, category, rating, message }) => {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (!category) errors.category = 'Please select a message type.'
  if (!rating) errors.rating = 'Please rate the portfolio.'
  if (message.trim().length < 10) errors.message = 'Your message must be at least 10 characters.'
  return errors
}

// Reusable input with forwardRef (label linked with useId, shows its own error)
const FormInput = forwardRef(({ label, id, error, ...props }, ref) => {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div>
      <label htmlFor={inputId} className={labelClass}>
        {label}
      </label>
      <input
        id={inputId}
        ref={ref}
        className={inputClass}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className={errorClass}>
          {error}
        </p>
      )}
    </div>
  )
})

FormInput.displayName = 'FormInput'

const ContactForm = () => {
  const nameInputRef = useRef(null)
  const nextEntryId = useRef(1)

  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [entries, setEntries] = useState([]) // session only - nothing is saved

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }))
    setErrors((prev) => ({ ...prev, [name]: undefined })) // clear error while typing
    setStatus('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const found = validate(formData)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setEntries((prev) => [{ id: nextEntryId.current++, ...formData }, ...prev])
    setStatus(`Thank you, ${formData.name}! Your message was added to the guestbook below.`)
    setFormData(EMPTY_FORM)
    nameInputRef.current?.focus()
  }

  return (
    <>
      <form className="max-w-2xl space-y-6" onSubmit={handleSubmit} noValidate>
        <FormInput
          ref={nameInputRef}
          label="Your Name"
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          error={errors.name}
        />

        <FormInput
          label="Your Email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          error={errors.email}
        />

        <div>
          <label htmlFor="category" className={labelClass}>
            Message Type
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={inputClass}
            aria-invalid={errors.category ? 'true' : 'false'}
          >
            <option value="">Select a type</option>
            <option value="Guestbook Comment">Guestbook Comment</option>
            <option value="Survey Feedback">Survey Feedback</option>
            <option value="Collaboration">Collaboration</option>
            <option value="Project Inquiry">Project Inquiry</option>
          </select>
          {errors.category && (
            <p role="alert" className={errorClass}>
              {errors.category}
            </p>
          )}
        </div>

        <fieldset>
          <legend className={labelClass}>How would you rate this portfolio?</legend>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {RATINGS.map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="rating"
                  value={option}
                  checked={formData.rating === option}
                  onChange={handleChange}
                  className="h-4 w-4 accent-apc-gold"
                />
                {option}
              </label>
            ))}
          </div>
          {errors.rating && (
            <p role="alert" className={errorClass}>
              {errors.rating}
            </p>
          )}
        </fieldset>

        <div>
          <label htmlFor="message" className={labelClass}>
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className={inputClass}
            aria-invalid={errors.message ? 'true' : 'false'}
          />
          {errors.message && (
            <p role="alert" className={errorClass}>
              {errors.message}
            </p>
          )}
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
            className="h-4 w-4 accent-apc-gold"
          />
          I agree to be contacted regarding my message.
        </label>

        <button
          type="submit"
          className="rounded-lg bg-apc-gold px-6 py-3 font-semibold text-slate-900 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora"
        >
          Send Message ↗
        </button>

        {status && (
          <p
            role="status"
            className="rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm text-green-700 dark:text-green-300"
          >
            {status}
          </p>
        )}
      </form>

      {entries.length > 0 && (
        <div className="mt-14 max-w-2xl">
          <h2 className="font-[Playfair_Display] text-2xl font-bold">Guestbook entries</h2>
          <p className="mb-5 mt-1 text-sm text-slate-500 dark:text-slate-400">
            Shown for this visit only. Nothing is saved.
          </p>

          <ul className="grid gap-4">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="rounded-xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
              >
                <strong>{entry.name}</strong>
                <span className="mb-2 mt-1 block text-xs text-apc-gold">
                  {entry.category} · {entry.rating}
                </span>
                <p className="leading-relaxed text-slate-600 dark:text-slate-300">{entry.message}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

export default ContactForm