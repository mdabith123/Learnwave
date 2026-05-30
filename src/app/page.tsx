'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Users, Brain, Award, Clock, Star, ArrowRight, CheckCircle, Zap, Target, Lightbulb } from 'lucide-react'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Learning",
      description: "Get personalized study assistance with our advanced AI tutor",
      gradient: "from-amber-600 via-orange-600 to-amber-700",
      glowColor: "shadow-amber-600/40"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Mentorship",
      description: "Connect with VTU faculty and industry experts for guidance",
      gradient: "from-yellow-700 via-amber-700 to-orange-700",
      glowColor: "shadow-amber-700/40"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Comprehensive Resources",
      description: "Access notes, papers, and study materials all in one place",
      gradient: "from-orange-600 via-amber-600 to-yellow-600",
      glowColor: "shadow-orange-600/40"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Placement Preparation",
      description: "Ace your interviews with AI-powered preparation tools",
      gradient: "from-amber-700 via-yellow-700 to-amber-800",
      glowColor: "shadow-amber-700/40"
    }
  ]

  const stats = [
    { label: "Active Students", value: "10,000+", icon: <Users className="w-5 h-5" /> },
    { label: "Expert Mentors", value: "500+", icon: <Award className="w-5 h-5" /> },
    { label: "Study Resources", value: "50,000+", icon: <BookOpen className="w-5 h-5" /> },
    { label: "Success Rate", value: "95%", icon: <Target className="w-5 h-5" /> }
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50 to-orange-50 text-stone-800 overflow-hidden relative">
      {/* Animated Background with Beige Tones */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Warm Beige Orb */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>

        {/* Tan Gradient Orb */}
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-yellow-200 to-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse animation-delay-2000"></div>

        {/* Soft Brown Orb */}
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-orange-200 to-amber-300 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-pulse animation-delay-4000"></div>

        {/* Cream Gradient Orb */}
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-pulse animation-delay-3000"></div>

        {/* Golden Beige Orb */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-5000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-6 lg:px-12">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-lg flex items-center justify-center shadow-lg shadow-amber-600/30 hover:shadow-amber-600/50 transition-all">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-amber-700 via-orange-700 to-amber-800 bg-clip-text text-transparent">
            LearnWave
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/auth/login">
            <Button variant="ghost" className="text-stone-700 hover:text-amber-700 hover:bg-amber-100/50 transition-all">
              Login
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:from-amber-700 hover:via-orange-700 hover:to-amber-800 text-white transition-all transform hover:scale-105 shadow-lg shadow-amber-600/30 hover:shadow-amber-600/50">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white border-none px-4 py-2 shadow-lg shadow-amber-600/30">
            🚀 Empowering VTU Students Through AI
          </Badge>

          <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-700 via-orange-700 to-amber-800 bg-clip-text text-transparent">
            LearnWave
          </h1>

          <p className="text-xl lg:text-2xl text-stone-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your AI-powered academic support platform designed exclusively for VTU students.
            Centralize learning, connect with mentors, and accelerate your success.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/auth/register">
              <Button size="lg" className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:from-amber-700 hover:via-orange-700 hover:to-amber-800 text-white text-lg px-8 py-4 transition-all transform hover:scale-105 shadow-xl shadow-amber-600/30 hover:shadow-amber-600/50">
                Start Learning Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="border-2 border-amber-700 text-amber-800 hover:bg-gradient-to-r hover:from-amber-600 hover:to-orange-600 hover:text-white hover:border-transparent text-lg px-8 py-4 transition-all transform hover:scale-105">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-200 hover:border-amber-400 hover:bg-white/80 hover:shadow-xl hover:shadow-amber-600/20 transition-all transform hover:scale-105">
                <div className="flex items-center justify-center mb-2 text-amber-700">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent mb-1">{stat.value}</div>
                <div className="text-sm text-stone-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-amber-700 via-orange-700 to-amber-800 bg-clip-text text-transparent">
            Why Choose LearnWave?
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`bg-white/70 backdrop-blur-sm border-amber-200 hover:border-amber-400 hover:bg-white/90 hover:shadow-2xl hover:shadow-amber-600/20 transition-all transform hover:scale-105 ${activeFeature === index ? 'ring-2 ring-amber-500 shadow-2xl shadow-amber-600/30' : ''}`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <CardHeader>
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-4 transform transition-all hover:rotate-12 hover:scale-110 shadow-lg ${feature.glowColor}`}>
                    {feature.icon}
                  </div>
                  <CardTitle className="text-2xl bg-gradient-to-r from-amber-800 to-orange-800 bg-clip-text text-transparent">{feature.title}</CardTitle>
                  <CardDescription className="text-stone-600 text-lg">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-stone-600">
                      <CheckCircle className="w-4 h-4 text-amber-600" />
                      <span>Advanced AI technology</span>
                    </div>
                    <div className="flex items-center space-x-2 text-stone-600">
                      <CheckCircle className="w-4 h-4 text-amber-600" />
                      <span>24/7 availability</span>
                    </div>
                    <div className="flex items-center space-x-2 text-stone-600">
                      <CheckCircle className="w-4 h-4 text-amber-600" />
                      <span>Personalized experience</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 border-none shadow-2xl shadow-amber-600/30">
            <CardHeader className="pb-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Learning?
              </h2>
              <p className="text-xl text-amber-50">
                Join thousands of VTU students already excelling with LearnWave
              </p>
            </CardHeader>
            <CardContent>
              <Link href="/auth/register">
                <Button size="lg" className="bg-white text-amber-700 hover:bg-amber-50 hover:text-amber-800 text-lg px-8 py-4 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Get Started Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-amber-200 px-6 lg:px-12 py-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 lg:mb-0">
            <div className="w-8 h-8 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 rounded-lg flex items-center justify-center shadow-lg shadow-amber-600/30">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">LearnWave</span>
          </div>
          <p className="text-stone-600">
            © 2024 LearnWave. Empowering VTU students with AI-driven learning.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-3000 {
          animation-delay: 3s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-5000 {
          animation-delay: 5s;
        }
      `}</style>
    </div>
  )
}
