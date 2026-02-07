import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageTransition } from '../../components/animations'
import { Input, Button } from '../../components/common'
import { useFormValidation } from '../../hooks/useFormValidation'

export default function SignUp() {
  const [customError, setCustomError] = useState('')
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useFormValidation({
    username: { required: true, minLength: 2 },
    email: { required: true, email: true },
    password: { required: true, minLength: 8 },
    confirmPassword: { required: true },
  })

  const onSubmit = (data) => {
    if (data.password !== data.confirmPassword) {
      setCustomError('Passwords do not match')
      return
    }
    setCustomError('')
    // Frontend-only: no API
  }

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex items-center justify-center py-12">
        <div className="container-narrow">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
            <h1 className="page-title text-gray-900 dark:text-white mb-2 text-center">Create account</h1>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-8">Sign up for Sylertron</p>

            {customError && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm">
                {customError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                type="text"
                label="Username"
                name="username"
                value={values.username}
                onChange={(v) => handleChange('username', v)}
                onBlur={() => handleBlur('username')}
                error={touched.username ? errors.username : undefined}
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
                required
              />
              <Input
                type="password"
                label="Password"
                name="password"
                value={values.password}
                onChange={(v) => { handleChange('password', v); setCustomError('') }}
                onBlur={() => handleBlur('password')}
                error={touched.password ? errors.password : undefined}
                required
              />
              <Input
                type="password"
                label="Confirm password"
                name="confirmPassword"
                value={values.confirmPassword}
                onChange={(v) => { handleChange('confirmPassword', v); setCustomError('') }}
                onBlur={() => handleBlur('confirmPassword')}
                error={touched.confirmPassword && values.password !== values.confirmPassword ? 'Passwords do not match' : touched.confirmPassword ? errors.confirmPassword : undefined}
                required
              />
              <Button type="submit" size="lg" className="w-full">Sign up</Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
              Already have an account? <Link to="/login" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
