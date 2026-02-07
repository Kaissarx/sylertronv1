import { useState, useCallback } from 'react'
import { validateEmail, validateRequired, validateMinLength } from '../utils/validation'

export function useFormValidation(rules = {}) {
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const validateField = useCallback(
    (name, value) => {
      const r = rules[name]
      if (!r) return null
      if (r.required) {
        const e = validateRequired(value, name)
        if (e) return e
      }
      if (!value && !r.required) return null
      if (r.email) {
        const e = validateEmail(value)
        if (e) return e
      }
      if (r.minLength) {
        const e = validateMinLength(value, r.minLength, name)
        if (e) return e
      }
      return null
    },
    [rules]
  )

  const handleChange = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[name]
      return next
    })
  }, [])

  const handleBlur = useCallback(
    (name) => {
      setTouched((prev) => ({ ...prev, [name]: true }))
      const err = validateField(name, values[name] ?? '')
      setErrors((prev) => ({ ...prev, [name]: err || undefined }))
    },
    [values, validateField]
  )

  const validateAll = useCallback(() => {
    const nextErrors = {}
    Object.keys(rules).forEach((name) => {
      const err = validateField(name, values[name] ?? '')
      if (err) nextErrors[name] = err
    })
    setTouched(Object.fromEntries(Object.keys(rules).map((k) => [k, true])))
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }, [rules, values, validateField])

  const handleSubmit = useCallback(
    (onSubmit) => (e) => {
      e?.preventDefault()
      if (!validateAll() || !onSubmit) return
      onSubmit(values)
    },
    [values, validateAll]
  )

  const reset = useCallback(() => {
    setValues({})
    setErrors({})
    setTouched({})
  }, [])

  return { values, errors, touched, handleChange, handleBlur, handleSubmit, reset }
}
