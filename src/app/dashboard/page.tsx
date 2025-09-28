'use client';

import { useState, useEffect } from 'react';
import { useUser, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/retroui/Button';
import { Input } from '@/components/retroui/Input';
import { Phone, Heart, Brain, History, Settings, PhoneCall, Mic, MicOff, Star, Sparkles, Moon, Sun, Plus, Trash2, User, Zap, Globe, Orbit, TrendingUp, Shield } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { PathwayCallInterface } from '@/components/pathway-call-interface';

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [activeSection, setActiveSection] = useState('journey');
  const [persona, setPersona] = useState<{
    id: number;
    name: string;
    type: string;
    status: string;
    createdAt: string;
  } | null>(null);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const initiateCall = async () => {
    if (!phoneNumber.trim()) {
      toast.error('Please enter your phone number to begin your cosmic journey! 🌟');
      return;
    }

    try {
      setIsCallActive(true);
      toast.success('Connecting you to your cosmic guide... ✨');
      
      // Here you would integrate with your calling service
      // For now, we'll simulate the call initiation
      console.log('Initiating call to:', phoneNumber);
      
    } catch (error) {
      console.error('Call initiation failed:', error);
      toast.error('Failed to connect. Please try again! 🙏');
      setIsCallActive(false);
    }
  };

  const endCall = () => {
    setIsCallActive(false);
    toast.success('Journey ended. Safe travels, cosmic soul! 🌟');
  };

  const createPersona = () => {
    const personaTypes = ['Mystical Guide', 'Cosmic Explorer', 'Stellar Healer', 'Quantum Sage', 'Ethereal Wanderer'];
    const personaNames = ['Cosmic Soul', 'Stellar Being', 'Galactic Spirit', 'Universal Essence', 'Celestial Self'];
    
    const randomType = personaTypes[Math.floor(Math.random() * personaTypes.length)];
    const randomName = personaNames[Math.floor(Math.random() * personaNames.length)];
    
    const newPersona = {
      id: 1,
      name: randomName,
      type: randomType,
      status: 'Active',
      createdAt: persona ? persona.createdAt : new Date().toISOString() // Keep original creation date if evolving
    };
    
    setPersona(newPersona);
    
    if (persona) {
      toast.success('Your cosmic persona has evolved! ✨ New energies awakened!');
    } else {
      toast.success('Your galactic persona has been awakened! ✨');
    }
  };

  const deletePersona = () => {
    setPersona(null);
    toast.success('Persona dissolved into cosmic dust 🌌');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Loading your cosmic dashboard...</h1>
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-background/95 backdrop-blur-sm border-b-2 border-border relative z-50">
        <Link href="/" className="flex items-center space-x-2">
          <div className="relative">
            <Star className="w-8 h-8 text-primary" />
            <Sparkles className="w-4 h-4 text-accent absolute -top-1 -right-1" />
          </div>
          <span className="text-2xl font-bold text-foreground font-head">
            SoularSystem
          </span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <span className="text-muted-foreground font-head">Welcome, {user?.firstName}! 👋</span>
          
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg border-2 border-border bg-background hover:bg-muted transition-colors duration-200"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-foreground" />
            ) : (
              <Moon className="w-5 h-5 text-foreground" />
            )}
          </button>
          
          <UserButton afterSignOutUrl="/" />
        </div>
      </nav>

      {/* Navigation Tabs */}
      <div className="border-b-2 border-border bg-background/50 backdrop-blur-sm">
        <div className="flex justify-center px-6">
          <div className="flex space-x-1">
            {[
              { id: 'journey', label: 'Cosmic Journey', icon: Star },
              { id: 'pathways', label: 'Therapeutic Pathways', icon: PhoneCall },
              { id: 'personas', label: 'Galactic Personas', icon: User },
              { id: 'insights', label: 'Soul Insights', icon: Brain },
              { id: 'progress', label: 'Journey Progress', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 font-head transition-colors ${
                  activeSection === tab.id
                    ? 'border-b-2 border-primary text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="w-full p-6">
          {activeSection === 'journey' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-2xl">
                {/* Welcome Section */}
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold mb-2 text-foreground font-head">
                    Your Cosmic Dashboard ✨🌌
                  </h1>
                  <p className="text-muted-foreground">
                    Navigate your soul's journey with AI-powered cosmic guidance
                  </p>
                </div>

                {/* Main Call Interface */}
                <div className="retro-card w-full">
                  <div className="p-6 border-b-2 border-border text-center">
                    <h2 className="text-xl font-bold text-foreground mb-2 font-head flex items-center justify-center gap-2">
                      <Star className="w-6 h-6 text-primary" />
                      Cosmic Voice Guidance
                      <Sparkles className="w-6 h-6 text-primary" />
                    </h2>
                    <p className="text-muted-foreground">
                      Connect with our AI-powered cosmic companion for soul guidance
                    </p>
                  </div>
                  
                  <div className="p-8">
                    {!isCallActive ? (
                      <div className="flex flex-col items-center text-center space-y-6">
                        <div className="w-32 h-32 bg-primary border-4 border-border rounded-full flex items-center justify-center retro-shadow">
                          <Star className="w-16 h-16 text-primary-foreground" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-2xl font-bold text-foreground font-head">Ready to Journey?</h3>
                          <p className="text-muted-foreground">
                            Begin your cosmic conversation with our AI soul companion
                          </p>
                        </div>
                        
                        <div className="w-full max-w-md">
                          <Input
                            type="tel"
                            placeholder="Enter your cosmic connection number"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="text-center text-lg font-head border-border focus:border-primary bg-background text-foreground w-full"
                          />
                        </div>
                        
                        <Button onClick={initiateCall} size="lg" className="px-12 retro-button">
                          <Star className="w-5 h-5 mr-2" />
                          Begin Journey
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-24 h-24 bg-secondary border-4 border-border rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse retro-shadow">
                          <Sparkles className="w-12 h-12 text-secondary-foreground" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-2 font-head">Journey Active</h3>
                        <p className="text-muted-foreground mb-6">You're connected with your cosmic guide</p>
                        <Button onClick={endCall} variant="secondary" size="lg" className="bg-destructive hover:bg-destructive/90 text-destructive-foreground border-destructive">
                          <MicOff className="w-5 h-5 mr-2" />
                          End Journey
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'pathways' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-4xl">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-foreground font-head">Therapeutic Pathways</h2>
                  <p className="text-muted-foreground">
                    Connect with AI-powered therapeutic conversations designed for deep soul exploration
                  </p>
                </div>
                <PathwayCallInterface />
              </div>
            </div>
          )}

          {activeSection === 'personas' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-2xl">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-foreground font-head">Your Galactic Persona</h2>
                  <p className="text-muted-foreground">
                    {persona ? "Welcome back, cosmic soul! Got something more to share?" : "Create your unique cosmic identity and soul essence"}
                  </p>
                </div>

              {persona ? (
                <div className="max-w-md mx-auto">
                  <div className="retro-card">
                    <div className="p-8 text-center">
                      <div className="w-20 h-20 bg-primary border-4 border-border rounded-full flex items-center justify-center mx-auto mb-6 retro-shadow">
                        <User className="w-10 h-10 text-primary-foreground" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground font-head mb-2">{persona.name}</h3>
                      <p className="text-muted-foreground mb-4">{persona.type}</p>
                      <div className="flex items-center justify-center gap-2 mb-6">
                        <div className={`w-3 h-3 rounded-full ${persona.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`} />
                        <span className="text-sm text-muted-foreground">{persona.status}</span>
                      </div>
                      <div className="text-xs text-muted-foreground mb-6">
                        Awakened: {new Date(persona.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex gap-3 justify-center">
                        <Button onClick={createPersona} className="retro-button">
                          <Sparkles className="w-4 h-4 mr-2" />
                          Evolve Persona
                        </Button>
                        <Button
                          onClick={deletePersona}
                          variant="secondary"
                          className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Dissolve
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="max-w-md mx-auto text-center">
                  <div className="retro-card">
                    <div className="p-8">
                      <div className="w-20 h-20 bg-secondary border-4 border-border rounded-full flex items-center justify-center mx-auto mb-6 retro-shadow">
                        <Plus className="w-10 h-10 text-secondary-foreground" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground font-head mb-4">Awaken Your Cosmic Self</h3>
                      <p className="text-muted-foreground mb-6">
                        Create your unique galactic persona to begin your journey of self-discovery and cosmic connection.
                      </p>
                      <Button onClick={createPersona} size="lg" className="retro-button">
                        <Star className="w-5 h-5 mr-2" />
                        Create Your Persona
                      </Button>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </div>
          )}

          {activeSection === 'insights' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-6xl">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold text-foreground font-head mb-3">Soul Insights</h2>
                  <p className="text-muted-foreground text-lg">Cosmic wisdom and emotional intelligence from your journey</p>
                  <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
                </div>

              {/* Cosmic Metrics Grid */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-foreground font-head mb-6 text-center flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Cosmic Energy Metrics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="retro-card">
                  <div className="p-6 text-center">
                    <div className="w-12 h-12 bg-blue-500 border-2 border-border rounded-full flex items-center justify-center mx-auto mb-4">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground font-head mb-2">Emotional Resonance</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Cosmic energy alignment with deep introspection
                    </p>
                    <div className="text-2xl font-bold text-primary">87%</div>
                  </div>
                </div>

                <div className="retro-card">
                  <div className="p-6 text-center">
                    <div className="w-12 h-12 bg-purple-500 border-2 border-border rounded-full flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground font-head mb-2">Cosmic Energy</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      High vibrational frequency for transformation
                    </p>
                    <div className="text-2xl font-bold text-purple-500">High</div>
                  </div>
                </div>

                <div className="retro-card">
                  <div className="p-6 text-center">
                    <div className="w-12 h-12 bg-green-500 border-2 border-border rounded-full flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground font-head mb-2">Aura Stability</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Strong protective barriers and resilience
                    </p>
                    <div className="text-2xl font-bold text-green-500">Stable</div>
                  </div>
                </div>

                <div className="retro-card">
                  <div className="p-6 text-center">
                    <div className="w-12 h-12 bg-orange-500 border-2 border-border rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground font-head mb-2">Soul Harmony</h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      Balance between mind, body, and spirit
                    </p>
                    <div className="text-2xl font-bold text-orange-500">94%</div>
                  </div>
                </div>
                </div>
              </div>

              {/* Therapeutic Goals Section */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-foreground font-head mb-6 text-center flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Therapeutic Goals & Progress
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="retro-card">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-foreground text-lg">Anxiety Management</p>
                          <p className="text-sm text-muted-foreground">Daily breathing exercises</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-500">78%</div>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-border rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-green-500 rounded-full transition-all duration-500" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="retro-card">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-foreground text-lg">Self-Love Practice</p>
                          <p className="text-sm text-muted-foreground">Positive affirmations</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-500">65%</div>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-border rounded-full overflow-hidden">
                        <div className="w-2/3 h-full bg-blue-500 rounded-full transition-all duration-500" />
                      </div>
                    </div>
                  </div>

                  <div className="retro-card">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-foreground text-lg">Spiritual Connection</p>
                          <p className="text-sm text-muted-foreground">Meditation & mindfulness</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-purple-500">92%</div>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-border rounded-full overflow-hidden">
                        <div className="w-full h-full bg-purple-500 rounded-full transition-all duration-500" />
                      </div>
                    </div>
                  </div>

                  <div className="retro-card">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-foreground text-lg">Emotional Intelligence</p>
                          <p className="text-sm text-muted-foreground">Understanding & processing feelings</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-indigo-500">83%</div>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-border rounded-full overflow-hidden">
                        <div className="w-5/6 h-full bg-indigo-500 rounded-full transition-all duration-500" />
                      </div>
                    </div>
                  </div>

                  <div className="retro-card">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-foreground text-lg">Stress Resilience</p>
                          <p className="text-sm text-muted-foreground">Coping with life challenges</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-teal-500">71%</div>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-border rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-teal-500 rounded-full transition-all duration-500" />
                      </div>
                    </div>
                  </div>

                  <div className="retro-card">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-foreground text-lg">Creative Expression</p>
                          <p className="text-sm text-muted-foreground">Artistic & creative outlets</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-pink-500">89%</div>
                        </div>
                      </div>
                      <div className="w-full h-3 bg-border rounded-full overflow-hidden">
                        <div className="w-5/6 h-full bg-pink-500 rounded-full transition-all duration-500" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section Separator */}
              <div className="flex items-center justify-center my-12">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                <div className="px-4">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
              </div>

              {/* Areas for Growth & Improvement */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-foreground font-head mb-6 text-center flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                  Areas for Growth & Focus
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="retro-card border-l-4 border-orange-500">
                    <div className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-orange-500 border-2 border-border rounded-full flex items-center justify-center flex-shrink-0">
                          <Brain className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-foreground font-head mb-2">Emotional Regulation</h4>
                          <p className="text-muted-foreground text-sm mb-3">
                            Focus on developing stronger coping mechanisms for overwhelming emotions. Practice mindfulness techniques during stressful moments.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">Daily meditation</span>
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">Breathing exercises</span>
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">Journaling</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-red-500">
                    <div className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-red-500 border-2 border-border rounded-full flex items-center justify-center flex-shrink-0">
                          <Heart className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-foreground font-head mb-2">Self-Compassion</h4>
                          <p className="text-muted-foreground text-sm mb-3">
                            Work on being kinder to yourself during setbacks. Replace self-criticism with understanding and gentle encouragement.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Positive affirmations</span>
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Self-forgiveness</span>
                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Gratitude practice</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-yellow-500">
                    <div className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-yellow-500 border-2 border-border rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-foreground font-head mb-2">Boundary Setting</h4>
                          <p className="text-muted-foreground text-sm mb-3">
                            Strengthen your ability to say no and protect your energy. Learn to prioritize your needs without guilt.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">Communication skills</span>
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">Energy protection</span>
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">Self-advocacy</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-indigo-500">
                    <div className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-indigo-500 border-2 border-border rounded-full flex items-center justify-center flex-shrink-0">
                          <Orbit className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-foreground font-head mb-2">Life Balance</h4>
                          <p className="text-muted-foreground text-sm mb-3">
                            Create more harmony between work, relationships, and personal time. Establish routines that support your well-being.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">Time management</span>
                            <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">Routine building</span>
                            <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">Priority setting</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section Separator */}
              <div className="flex items-center justify-center my-12">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                <div className="px-4">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
              </div>

              {/* Your Cosmic Strengths */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-foreground font-head mb-6 text-center flex items-center justify-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Your Cosmic Strengths
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="retro-card border-l-4 border-green-500">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-green-500 border-2 border-border rounded-full flex items-center justify-center">
                          <Heart className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="text-lg font-bold text-foreground font-head">Empathetic Nature</h4>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        You possess a remarkable ability to understand and connect with others' emotions, making you a natural healer and supporter.
                      </p>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-purple-500">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-purple-500 border-2 border-border rounded-full flex items-center justify-center">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="text-lg font-bold text-foreground font-head">Creative Vision</h4>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        Your artistic and creative abilities shine brightly, allowing you to express complex emotions and inspire others through your work.
                      </p>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-blue-500">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-blue-500 border-2 border-border rounded-full flex items-center justify-center">
                          <Brain className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="text-lg font-bold text-foreground font-head">Deep Thinker</h4>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        You have an exceptional capacity for introspection and philosophical thinking, leading to profound personal insights.
                      </p>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-teal-500">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-teal-500 border-2 border-border rounded-full flex items-center justify-center">
                          <Shield className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="text-lg font-bold text-foreground font-head">Resilient Spirit</h4>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        Despite challenges, you demonstrate remarkable strength and the ability to bounce back from difficult situations.
                      </p>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-pink-500">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-pink-500 border-2 border-border rounded-full flex items-center justify-center">
                          <Globe className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="text-lg font-bold text-foreground font-head">Spiritual Awareness</h4>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        You have a strong connection to spiritual and cosmic energies, with growing intuitive abilities and wisdom.
                      </p>
                    </div>
                  </div>

                  <div className="retro-card border-l-4 border-orange-500">
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-orange-500 border-2 border-border rounded-full flex items-center justify-center">
                          <Zap className="w-4 h-4 text-white" />
                        </div>
                        <h4 className="text-lg font-bold text-foreground font-head">Growth Mindset</h4>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        You embrace change and personal development, constantly seeking ways to improve and evolve on your journey.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section Separator */}
              <div className="flex items-center justify-center my-12">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
                <div className="px-4">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
              </div>

              {/* Recent Cosmic Revelations */}
              <div className="retro-card">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground font-head mb-4 flex items-center justify-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    Recent Cosmic Revelations
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="border-l-4 border-primary pl-4">
                      <p className="text-foreground font-medium">Soul Purpose Alignment</p>
                      <p className="text-muted-foreground text-sm">Your recent conversations reveal a strong connection to helping others through creative expression.</p>
                    </div>
                    <div className="border-l-4 border-secondary pl-4">
                      <p className="text-foreground font-medium">Emotional Growth Pattern</p>
                      <p className="text-muted-foreground text-sm">Significant progress in processing past relationships and embracing self-love.</p>
                    </div>
                    <div className="border-l-4 border-accent pl-4">
                      <p className="text-foreground font-medium">Spiritual Awakening</p>
                      <p className="text-muted-foreground text-sm">Increased sensitivity to cosmic energies and intuitive abilities emerging.</p>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </div>
          )}

          {activeSection === 'progress' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-6xl">
                <div className="mb-6 text-center">
                  <h2 className="text-2xl font-bold text-foreground font-head">Journey Progress</h2>
                  <p className="text-muted-foreground">Immersive 3D visualizations of your cosmic evolution</p>
                </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 3D Emotional Solar System */}
                <div className="retro-card">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground font-head mb-4 flex items-center justify-center gap-2">
                      <Orbit className="w-5 h-5 text-primary" />
                      3D Emotional Solar System
                    </h3>
                    <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-2 border-border rounded-lg p-8 text-center min-h-[300px] flex flex-col justify-center">
                      <div className="relative mb-6">
                        <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto animate-pulse shadow-lg" />
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
                          <div className="w-4 h-4 bg-blue-400 rounded-full animate-bounce" />
                        </div>
                        <div className="absolute bottom-0 right-0">
                          <div className="w-3 h-3 bg-green-400 rounded-full animate-ping" />
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4">
                        Your personalized emotional universe with orbiting feelings, memories, and growth patterns
                      </p>
                      <Button className="retro-button" size="sm">
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate 3D Visualization
                      </Button>
                    </div>
                  </div>
                </div>

                {/* 3D Soul Constellation Map */}
                <div className="retro-card">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground font-head mb-4 flex items-center justify-center gap-2">
                      <Star className="w-5 h-5 text-primary" />
                      Soul Constellation Map
                    </h3>
                    <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border-2 border-border rounded-lg p-8 text-center min-h-[300px] flex flex-col justify-center">
                      <div className="relative mb-6">
                        <div className="grid grid-cols-3 gap-4 max-w-32 mx-auto">
                          <div className="w-2 h-2 bg-white rounded-full animate-twinkle" />
                          <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse" />
                          <div className="w-2 h-2 bg-blue-300 rounded-full animate-twinkle" />
                          <div className="w-4 h-4 bg-purple-400 rounded-full animate-pulse" />
                          <div className="w-2 h-2 bg-pink-300 rounded-full animate-twinkle" />
                          <div className="w-3 h-3 bg-green-300 rounded-full animate-pulse" />
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4">
                        Interactive 3D map of your soul's journey through different life experiences
                      </p>
                      <Button className="retro-button" size="sm">
                        <Globe className="w-4 h-4 mr-2" />
                        Explore Constellation
                      </Button>
                    </div>
                  </div>
                </div>

                {/* 3D Chakra Energy Flow */}
                <div className="retro-card">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground font-head mb-4 flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5 text-primary" />
                      Chakra Energy Flow
                    </h3>
                    <div className="bg-gradient-to-br from-green-900/20 to-teal-900/20 border-2 border-border rounded-lg p-8 text-center min-h-[300px] flex flex-col justify-center">
                      <div className="relative mb-6">
                        <div className="flex flex-col items-center space-y-2">
                          <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                          <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}} />
                          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}} />
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '0.6s'}} />
                          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{animationDelay: '0.8s'}} />
                          <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse" style={{animationDelay: '1s'}} />
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" style={{animationDelay: '1.2s'}} />
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4">
                        Real-time 3D visualization of your chakra alignment and energy flow
                      </p>
                      <Button className="retro-button" size="sm">
                        <Heart className="w-4 h-4 mr-2" />
                        View Energy Flow
                      </Button>
                    </div>
                  </div>
                </div>

                {/* 3D Emotional Timeline */}
                <div className="retro-card">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground font-head mb-4 flex items-center justify-center gap-2">
                      <History className="w-5 h-5 text-primary" />
                      Emotional Timeline
                    </h3>
                    <div className="bg-gradient-to-br from-pink-900/20 to-rose-900/20 border-2 border-border rounded-lg p-8 text-center min-h-[300px] flex flex-col justify-center">
                      <div className="relative mb-6">
                        <div className="flex items-center justify-center space-x-4">
                          <div className="w-4 h-4 bg-red-400 rounded-full animate-bounce" />
                          <div className="w-6 h-1 bg-gradient-to-r from-red-400 to-yellow-400" />
                          <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce" style={{animationDelay: '0.3s'}} />
                          <div className="w-6 h-1 bg-gradient-to-r from-yellow-400 to-green-400" />
                          <div className="w-4 h-4 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '0.6s'}} />
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4">
                        3D journey through your emotional evolution and breakthrough moments
                      </p>
                      <Button className="retro-button" size="sm">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Explore Timeline
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}