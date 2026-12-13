import FormInput from './FormInput'
import SigninAction from './SigninAction'
import { useState } from 'react'
import { Lock, Mail, Phone, MapPin, Eye, EyeOff } from 'lucide-react'

function SignupForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmpassword')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setError('')
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="fullname"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Full Name
        </label>
        <FormInput 
          id="fullname"
          name="fullname"
          type="text"
          autoComplete="name"
          required
          placeholder="Enter your full name"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="email"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Email
        </label>
        <FormInput
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Enter your email"
          icon={Mail}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="contact"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Contact Number
        </label>
        <FormInput
          id="contact"
          name="contact"
          type="tel"
          autoComplete="tel"
          required
          placeholder="Enter your contact number"
          icon={Phone}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="address"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Address
        </label>
        <FormInput
          id="address"
          name="address"
          type="text"
          autoComplete="street-address"
          required
          placeholder="Enter your address"
          icon={MapPin}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label 
          htmlFor="password"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Password
        </label>
        <span className="font-manrope text-xs text-slate-500 font-normal">
          Must be at least 8 characters
        </span>

        <div className="relative">
          <FormInput
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            minLength={8}
            required
            icon={Lock}
            placeholder="Enter your password"
            className="pr-10"
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()} 
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
          >
            {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="confirmpassword"
          className="font-manrope text-sm font-semibold text-slate-700"
        >
          Confirm Password
        </label>

        <div className="relative">
          <FormInput
            id="confirmpassword"
            name="confirmpassword"
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            minLength={8}
            required
            icon={Lock}
            placeholder="Confirm your password"
            className="pr-10"
          />
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()} 
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
          >
            {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="font-manrope text-sm text-red-600">
          {error}
        </p>
      )}

      <SigninAction>Sign up</SigninAction>
    </form>
  )
}

export default SignupForm