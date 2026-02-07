import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { PageTransition } from '../../components/animations'
import SectionAnimatedBackground from '../../components/home/SectionAnimatedBackground/SectionAnimatedBackground'
import { Input, Button } from '../../components/common'
import { useAuth } from '../../hooks/useAuth'
import { useFormValidation } from '../../hooks/useFormValidation'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useFormValidation({
    email: { required: true, email: true },
    password: { required: true, minLength: 8 },
  })

  const onSubmit = async (data) => {
    setSubmitting(true)
    setError('')
    const result = await login(data.email, data.password)
    if (result.success) navigate('/')
    else setError(result.error || 'Invalid email or password')
    setSubmitting(false)
  }

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex items-center justify-center py-12 bg-gradient-to-br from-brand-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
        <SectionAnimatedBackground />
        <div className="container-narrow relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8"
          >
            <h1 className="page-title text-gray-900 dark:text-white mb-2 text-center">Welcome back</h1>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-6">Sign in to your account</p>

            <div className="mb-6 p-4 bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-lg">
              <p className="text-sm font-semibold text-brand-800 dark:text-brand-300 mb-1">Demo credentials</p>
              <p className="text-sm text-brand-700 dark:text-brand-400">Email: admin@admin.com</p>
              <p className="text-sm text-brand-700 dark:text-brand-400">Password: admin1234</p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                type="email"
                label="Email"
                name="email"
                value={values.email}
                onChange={(v) => { handleChange('email', v); setError('') }}
                onBlur={() => handleBlur('email')}
                error={touched.email ? errors.email : undefined}
                placeholder="admin@admin.com"
                required
              />
              <Input
                type="password"
                label="Password"
                name="password"
                value={values.password}
                onChange={(v) => { handleChange('password', v); setError('') }}
                onBlur={() => handleBlur('password')}
                error={touched.password ? errors.password : undefined}
                placeholder="••••••••"
                required
              />
              <Button type="submit" size="lg" className="w-full" disabled={submitting} loading={submitting}>
                Sign in
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">Sign up</Link>
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
