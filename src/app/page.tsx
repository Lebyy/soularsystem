'use client';

import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Heart, Brain, Users, Star, Shield, Zap, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-white/80 backdrop-blur-sm border-b border-purple-200">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            MindFriend
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          {isSignedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </>
          ) : (
            <>
              <SignInButton mode="modal">
                <Button variant="ghost">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button>Get Started</Button>
              </SignUpButton>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
            Your Mental Health
            <span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">
              {' '}Companion
            </span>
            {' '}🌸
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Join thousands who have found support, healing, and hope through MindFriend
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {isSignedIn ? (
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 py-4">
                  <Phone className="w-5 h-5 mr-2" />
                  Start a Call
                </Button>
              </Link>
            ) : (
              <SignUpButton mode="modal">
                <Button size="lg" className="text-lg px-8 py-4">
                  <Phone className="w-5 h-5 mr-2" />
                  Start Your Journey
                </Button>
              </SignUpButton>
            )}
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              <Heart className="w-5 h-5 mr-2" />
              Learn More
            </Button>
          </div>

          {/* Bengali Cultural Element */}
          <div className="text-4xl mb-8">🪷 🌺 🎨 🎭 🎵</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Why Choose MindFriend? ✨
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <CardTitle>AI Voice Calls 🤖</CardTitle>
                <CardDescription>
                  Connect instantly with AI-powered emotional support and personalized care
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Emotional Intelligence</CardTitle>
                <CardDescription>
                  Advanced AI analyzes your emotions and provides personalized insights
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Privacy First</CardTitle>
                <CardDescription>
                  Your data is encrypted and secure. We prioritize your privacy above all
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Community Support</CardTitle>
                <CardDescription>
                  Join a caring community of individuals on their wellness journey
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <CardTitle>24/7 Availability 🌙</CardTitle>
                <CardDescription>
                  Round-the-clock support whenever you need someone to talk to
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Cultural Sensitivity 🌍</CardTitle>
                <CardDescription>
                  Culturally aware support that respects diverse backgrounds and values
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 text-center bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Ready to Start Your Journey? 🚀
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of users who have found peace and happiness through our platform
          </p>
          
          {!isSignedIn && (
            <SignUpButton mode="modal">
              <Button size="lg" className="text-lg px-12 py-4">
                <Star className="w-5 h-5 mr-2" />
                Start Free Today
              </Button>
            </SignUpButton>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-purple-200 px-6 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="h-6 w-6 text-pink-300" />
            <span className="text-xl font-bold text-white">MindFriend</span>
          </div>
          <p className="text-white/60">
            Supporting mental health with AI, compassion, and personalized care
          </p>
          <div className="mt-4 text-2xl">🪷</div>
        </div>
      </footer>
    </div>
  );
}
