'use client';

import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import { Button } from '@/components/retroui/Button';

import { Phone, Heart, Brain, Users, Star, Shield, Zap, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-white border-b-2 border-black">
        <div className="flex items-center space-x-2">
          <Heart className="w-8 h-8 text-pink-500" />
          <span className="text-2xl font-bold text-foreground font-head">
            MindFriend
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          {isSignedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline" size="md">Dashboard</Button>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </>
          ) : (
            <>
              <SignInButton mode="modal">
                <Button variant="outline" size="md">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button variant="default" size="md">Get Started</Button>
              </SignUpButton>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100">
        <div className="max-w-6xl mx-auto text-center">
          <div className="retro-card p-12 mb-8">
            <h1 className="text-6xl font-bold text-foreground mb-6 leading-tight font-head">
              Make your mental health
              <span className="block text-primary">
                stand out! 🌸
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              AI-powered mental health support built for making unique and modern 
              looking wellness experiences. Perfect for any journey using compassionate care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              {isSignedIn ? (
                <Link href="/dashboard">
                  <Button size="lg" variant="default">
                    <Phone className="w-5 h-5 mr-2" />
                    Start a Call
                  </Button>
                </Link>
              ) : (
                <SignUpButton mode="modal">
                  <Button size="lg" variant="default">
                    <Phone className="w-5 h-5 mr-2" />
                    Get Started
                  </Button>
                </SignUpButton>
              )}
              <Button variant="outline" size="lg">
                <Heart className="w-5 h-5 mr-2" />
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            <div className="retro-card p-6 text-center">
              <div className="text-3xl mb-2">🪷</div>
              <p className="text-sm font-medium">Mindfulness</p>
            </div>
            <div className="retro-card p-6 text-center">
              <div className="text-3xl mb-2">🌸</div>
              <p className="text-sm font-medium">Healing</p>
            </div>
            <div className="retro-card p-6 text-center">
              <div className="text-3xl mb-2">🎭</div>
              <p className="text-sm font-medium">Expression</p>
            </div>
            <div className="retro-card p-6 text-center">
              <div className="text-3xl mb-2">🎵</div>
              <p className="text-sm font-medium">Harmony</p>
            </div>
            <div className="retro-card p-6 text-center">
              <div className="text-3xl mb-2">🎶</div>
              <p className="text-sm font-medium">Music</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 font-head">
              Why Choose MindFriend? ✨
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the features that make our platform stand out from the rest
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="retro-card p-6 hover:translate-y-[-2px] transition-transform duration-200">
              <div className="w-12 h-12 bg-primary border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm">
                <Phone className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head">AI Voice Calls 🤖</h3>
              <p className="text-muted-foreground text-sm">
                Connect instantly with AI-powered emotional support and personalized care
              </p>
            </div>

            <div className="retro-card p-6 hover:translate-y-[-2px] transition-transform duration-200">
              <div className="w-12 h-12 bg-secondary border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm">
                <Heart className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head">24/7 Availability 🌙</h3>
              <p className="text-muted-foreground text-sm">
                Round-the-clock support whenever you need someone to talk to
              </p>
            </div>

            <div className="retro-card p-6 hover:translate-y-[-2px] transition-transform duration-200">
              <div className="w-12 h-12 bg-accent border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm">
                <Zap className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head">Instant Access ⚡</h3>
              <p className="text-muted-foreground text-sm">
                Get support when you need it most with immediate connection
              </p>
            </div>

            <div className="retro-card p-6 hover:translate-y-[-2px] transition-transform duration-200">
              <div className="w-12 h-12 bg-muted border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm">
                <Globe className="w-6 h-6 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head">Cultural Sensitivity 🌍</h3>
              <p className="text-muted-foreground text-sm">
                Culturally aware support that respects diverse backgrounds and values
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <div className="retro-card bg-background p-12">
            <h2 className="text-4xl font-bold text-foreground mb-6 font-head">
              Ready to Start Your Journey? 🚀
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands who have found support, healing, and hope through MindFriend. 
              Your mental health journey starts with a single conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isSignedIn ? (
                <SignUpButton mode="modal">
                  <Button size="lg" className="retro-button font-semibold px-8 py-3 font-head">
                    <Star className="w-5 h-5 mr-2" />
                    Start Your Journey
                  </Button>
                </SignUpButton>
              ) : (
                <Link href="/dashboard">
                  <Button size="lg" className="retro-button font-semibold px-8 py-3 font-head">
                    <Star className="w-5 h-5 mr-2" />
                    Go to Dashboard
                  </Button>
                </Link>
              )}
              <Button size="lg" variant="outline" className="font-semibold px-8 py-3 font-head">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted border-t-4 border-black py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold text-foreground font-head">MindFriend</span>
              </div>
              <p className="text-muted-foreground">
                Your trusted companion for mental health and emotional well-being.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-foreground font-head">Product</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-foreground font-head">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4 text-foreground font-head">Connect</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t-2 border-black mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 MindFriend. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
