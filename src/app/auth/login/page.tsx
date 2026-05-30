'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Zap, Eye, EyeOff, Loader2, Mail, Lock, User, BookOpen, GraduationCap, Users } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'STUDENT'
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        login(data.token, data.user)

        switch (data.user.role) {
          case 'ADMIN':
            router.push('/admin')
            break
          case 'MENTOR':
            router.push('/mentor')
            break
          case 'STUDENT':
          default:
            router.push('/student')
            break
        }
      } else {
        setError(data.error || 'Login failed')
      }
    } catch (error) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-cyan-50 via-blue-50 to-white relative overflow-hidden items-center justify-center p-12">
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-cyan-200/30 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-blue-200/30 rounded-full blur-2xl animate-pulse animation-delay-2000" />
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-cyan-300/20 rounded-full blur-xl animate-pulse animation-delay-4000" />

        {/* Main Illustration Container */}
        <div className="relative z-10 max-w-lg">
          {/* Logo */}
          <div className="mb-12">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                LearnWave
              </span>
            </div>
          </div>

          {/* Illustration - Custom SVG-like Design */}
          <div className="relative">
            {/* Desk/Platform */}
            <div className="relative bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl h-64 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />

              {/* Decorative circles */}
              <div className="absolute top-8 right-12 w-12 h-12 border-4 border-white/30 rounded-full animate-spin-slow" />
              <div className="absolute bottom-12 left-16 w-8 h-8 border-4 border-white/30 rounded-full animate-spin-slow animation-delay-2000" />

              {/* Person 1 - Left */}
              <div className="absolute left-8 bottom-0 flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full mb-2 shadow-lg" />
                <div className="w-20 h-32 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-t-3xl shadow-lg" />
                <div className="flex space-x-2 mt-2">
                  <div className="w-6 h-20 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-full shadow-md" />
                  <div className="w-6 h-20 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-full shadow-md" />
                </div>
              </div>

              {/* Person 2 - Center */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-0 flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mb-2 shadow-lg" />
                <div className="w-20 h-28 bg-white rounded-t-3xl shadow-lg" />
              </div>

              {/* Plant */}
              <div className="absolute right-16 bottom-0 flex flex-col items-center">
                <div className="relative">
                  <div className="w-8 h-12 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-full shadow-md" />
                  <div className="absolute -left-2 top-2 w-6 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full" />
                  <div className="absolute -right-2 top-2 w-6 h-8 bg-gradient-to-bl from-cyan-500 to-blue-500 rounded-full" />
                </div>
                <div className="w-12 h-8 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-t-lg shadow-md" />
              </div>

              {/* Laptop */}
              <div className="absolute left-20 top-16 transform -rotate-12">
                <div className="w-24 h-16 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg shadow-xl border-2 border-gray-600">
                  <div className="w-full h-full bg-gradient-to-br from-cyan-300 to-blue-400 rounded-md m-1" />
                </div>
              </div>
            </div>

            {/* Bottom shadow */}
            <div className="mt-4 h-2 bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded-full blur-sm" />
          </div>

          {/* Floating Icons */}
          <div className="absolute top-20 right-0 animate-float">
            <BookOpen className="w-8 h-8 text-cyan-400" />
          </div>
          <div className="absolute top-40 -left-8 animate-float animation-delay-2000">
            <GraduationCap className="w-10 h-10 text-blue-400" />
          </div>
          <div className="absolute bottom-32 right-12 animate-float animation-delay-4000">
            <Users className="w-7 h-7 text-cyan-500" />
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                LearnWave
              </span>
            </div>
          </div>

          {/* Welcome Text */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome Back :)</h1>
            <p className="text-gray-500 flex items-center gap-1">
              To keep connected with us please login with your personal
              <br />
              information by email address and password 🔒
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div className="space-y-2">
              <Label htmlFor="role" className="text-gray-700 font-medium flex items-center gap-2">
                <User className="w-4 h-4 text-gray-500" />
                Login As
              </Label>
              <Select value={formData.role} onValueChange={(value) => handleChange('role', value)}>
                <SelectTrigger className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="STUDENT">🎓 Student</SelectItem>
                  <SelectItem value="MENTOR">👨‍🏫 Mentor</SelectItem>
                  <SelectItem value="ADMIN">👑 Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Justin@ghostlamp.io"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="h-12 pl-11 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                  required
                />
                {formData.email && formData.email.includes('@') && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className="h-12 pl-11 pr-11 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-all ${rememberMe ? 'bg-green-500 border-green-500' : 'border-gray-300 bg-white'
                    }`}>
                    {rememberMe && (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-600 group-hover:text-gray-800">Remember Me</span>
              </label>
              <Link href="/auth/forgot-password" className="text-sm text-gray-500 hover:text-cyan-600 transition-colors">
                Forget Password?
              </Link>
            </div>

            {/* Error Alert */}
            {error && (
              <Alert className="bg-red-50 border-red-200 text-red-800">
                <AlertDescription className="flex items-center gap-2">
                  <span className="text-lg">⚠️</span>
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Login Now'
              )}
            </Button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or you can join with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="flex gap-4 justify-center">
              <button
                type="button"
                className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 hover:border-cyan-500 flex items-center justify-center transition-all hover:shadow-md group"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </button>
              <button
                type="button"
                className="w-12 h-12 rounded-full bg-[#1877F2] hover:bg-[#166FE5] flex items-center justify-center transition-all hover:shadow-md"
              >
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>
              <button
                type="button"
                className="w-12 h-12 rounded-full bg-[#1DA1F2] hover:bg-[#1A91DA] flex items-center justify-center transition-all hover:shadow-md"
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </button>
            </div>

            {/* Create Account Link */}
            <div className="text-center pt-4">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <Link href="/auth/register" className="text-cyan-600 hover:text-cyan-700 font-semibold transition-colors">
                  Create Account
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
