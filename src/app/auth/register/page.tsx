'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Zap, Eye, EyeOff, Loader2, Mail, Lock, User, BookOpen, GraduationCap, Users, UserPlus } from 'lucide-react'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'STUDENT',
    usn: '',
    branch: '',
    semester: '',
    bio: '',
    expertise: '',
    experience: '',
    resume: null as File | null
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const branches = [
    'Computer Science & Engineering',
    'Information Science & Engineering',
    'Electronics & Communication Engineering',
    'Electrical & Electronics Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Chemical Engineering'
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          ...(formData.role === 'STUDENT' && {
            usn: formData.usn,
            branch: formData.branch,
            semester: parseInt(formData.semester)
          }),
          ...(formData.role === 'MENTOR' && {
            bio: formData.bio,
            expertise: formData.expertise.split(',').map(e => e.trim()),
            experience: formData.experience
          })
        }),
      })

      const data = await response.json()

      if (response.ok) {
        if (formData.role === 'MENTOR') {
          router.push('/auth/mentor-success')
        } else {
          localStorage.setItem('token', data.token)
          localStorage.setItem('user', JSON.stringify(data.user))
          router.push('/student')
        }
      } else {
        setError(data.error || 'Registration failed')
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

  const handleFileChange = (file: File) => {
    setFormData(prev => ({ ...prev, resume: file }))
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

      {/* Right Side - Register Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white overflow-y-auto">
        <div className="w-full max-w-2xl py-8">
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
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Join LearnWave :)</h1>
            <p className="text-gray-500">
              Create your account and start your learning journey with us 🚀
            </p>
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-700 font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-500" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                  required
                />
              </div>
            </div>

            {/* Role Selection */}
            <div className="space-y-2">
              <Label htmlFor="role" className="text-gray-700 font-medium flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-gray-500" />
                I am a
              </Label>
              <Select value={formData.role} onValueChange={(value) => handleChange('role', value)}>
                <SelectTrigger className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="STUDENT">🎓 Student</SelectItem>
                  <SelectItem value="MENTOR">👨‍🏫 Mentor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Student Specific Fields */}
            {formData.role === 'STUDENT' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="usn" className="text-gray-700 font-medium">
                    VTU USN
                  </Label>
                  <Input
                    id="usn"
                    type="text"
                    placeholder="1XX21CS001"
                    value={formData.usn}
                    onChange={(e) => handleChange('usn', e.target.value)}
                    className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="branch" className="text-gray-700 font-medium">
                      Branch
                    </Label>
                    <Select value={formData.branch} onValueChange={(value) => handleChange('branch', value)}>
                      <SelectTrigger className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500">
                        <SelectValue placeholder="Select your branch" />
                      </SelectTrigger>
                      <SelectContent>
                        {branches.map((branch) => (
                          <SelectItem key={branch} value={branch}>
                            {branch}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="semester" className="text-gray-700 font-medium">
                      Semester
                    </Label>
                    <Select value={formData.semester} onValueChange={(value) => handleChange('semester', value)}>
                      <SelectTrigger className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500">
                        <SelectValue placeholder="Select semester" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                          <SelectItem key={sem} value={sem.toString()}>
                            Semester {sem}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </>
            )}

            {/* Mentor Specific Fields */}
            {formData.role === 'MENTOR' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="bio" className="text-gray-700 font-medium">
                    Bio
                  </Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about yourself and your teaching experience..."
                    value={formData.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                    className="border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                    rows={3}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expertise" className="text-gray-700 font-medium">
                    Areas of Expertise
                  </Label>
                  <Input
                    id="expertise"
                    type="text"
                    placeholder="e.g., Data Structures, Algorithms, Web Development"
                    value={formData.expertise}
                    onChange={(e) => handleChange('expertise', e.target.value)}
                    className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                    required
                  />
                  <p className="text-xs text-gray-500">Separate multiple areas with commas</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-gray-700 font-medium">
                    Experience
                  </Label>
                  <Input
                    id="experience"
                    type="text"
                    placeholder="e.g., 5 years of industry experience"
                    value={formData.experience}
                    onChange={(e) => handleChange('experience', e.target.value)}
                    className="h-12 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                    required
                  />
                </div>
              </>
            )}

            {/* Password Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-gray-700 font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-500" />
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    className="h-12 pr-11 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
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

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-700 font-medium flex items-center gap-2">
                  <Lock className="w-4 h-4 text-gray-500" />
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    className="h-12 pr-11 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500 bg-gray-50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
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

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>

            {/* Sign In Link */}
            <div className="text-center pt-4">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link href="/auth/login" className="text-cyan-600 hover:text-cyan-700 font-semibold transition-colors">
                  Sign In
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
