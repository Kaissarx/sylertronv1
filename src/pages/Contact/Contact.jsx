import { useState } from 'react'
import { PageTransition, ScrollReveal } from '../../components/animations'
import SectionAnimatedBackground from '../../components/home/SectionAnimatedBackground/SectionAnimatedBackground'
import { Input, Button } from '../../components/common'
import { useFormValidation } from '../../hooks/useFormValidation'
import { contactService } from '../../services/contact.service'
import { COMPANY_INFO } from '../../utils/constants'

export default function Contact() {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset } = useFormValidation({
    name: { required: true, minLength: 2 },
    email: { required: true, email: true },
    message: { required: true, minLength: 10 },
  })

  const onSubmit = async (data) => {
    setSubmitting(true)
    setSuccess(false)
    try {
      const res = await contactService.submitContactForm(data)
      if (res.success) {
        setSuccess(true)
        reset()
        setTimeout(() => setSuccess(false), 5000)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageTransition>
      <div className=" bg-gradient-to-br from-brand-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
        <SectionAnimatedBackground />
        <div className="container-content section-pad relative z-10">
          <ScrollReveal direction="up">
            <h1 className="page-title text-gray-900 dark:text-white mb-4">Get in touch</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">We would love to hear from you.</p>
          </ScrollReveal>
        </div>
      </div>
      <div className="container-content section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ScrollReveal direction="left">
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
              <h2 className="section-title text-gray-900 dark:text-white mb-6">Send a message</h2>
              {success && (
                <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 border border-green-400 dark:border-green-700 rounded-lg text-green-800 dark:text-green-200">
                  Thank you for contacting us! We will get back to you soon.
                </div>
              )}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Input
                  type="text"
                  label="Name"
                  name="name"
                  value={values.name}
                  onChange={(v) => handleChange('name', v)}
                  onBlur={() => handleBlur('name')}
                  error={touched.name ? errors.name : undefined}
                  placeholder="Your name"
                  required
                />
                <Input
                  type="email"
                  label="Email"
                  name="email"
                  value={values.email}
                  onChange={(v) => handleChange('email', v)}
                  onBlur={() => handleBlur('email')}
                  error={touched.email ? errors.email : undefined}
                  placeholder="your@email.com"
                  required
                />
                <Input
                  type="textarea"
                  label="Message"
                  name="message"
                  value={values.message}
                  onChange={(v) => handleChange('message', v)}
                  onBlur={() => handleBlur('message')}
                  error={touched.message ? errors.message : undefined}
                  placeholder="Your message..."
                  required
                />
                <Button type="submit" size="lg" disabled={submitting} loading={submitting} className="w-full">
                  Send message
                </Button>
              </form>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <div>
              <h2 className="section-title text-gray-900 dark:text-white mb-6">Contact information</h2>
              <ul className="space-y-4 text-gray-600 dark:text-gray-400">
                <li>
                  <strong className="text-gray-900 dark:text-white">Email:</strong>{' '}
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-brand-600 dark:text-brand-400 hover:underline">{COMPANY_INFO.email}</a>
                </li>
                <li>
                  <strong className="text-gray-900 dark:text-white">Phone:</strong>{' '}
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-brand-600 dark:text-brand-400 hover:underline">{COMPANY_INFO.phone}</a>
                </li>
                <li>
                  <strong className="text-gray-900 dark:text-white">Address:</strong> {COMPANY_INFO.address}
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  )
}
