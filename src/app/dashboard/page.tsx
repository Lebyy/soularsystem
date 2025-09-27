'use client';

import { useState, useEffect } from 'react';
import { useUser, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/retroui/Button';
import { Input } from '@/components/retroui/Input';
import { Phone, Heart, Brain, History, Settings, PhoneCall, Mic, MicOff, Star, Sparkles, Moon, Sun, Plus, Trash2, User, Zap, Globe, Orbit, TrendingUp, Shield } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [activeSection, setActiveSection] = useState('journey');
  const [personas, setPersonas] = useState([
    { id: 1, name: 'Cosmic Explorer', type: 'Adventurous Soul', status: 'Active' },
    { id: 2, name: 'Stellar Healer', type: 'Empathic Guide', status: 'Dormant' }
  ]);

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
    const newPersona = {
      id: personas.length + 1,
      name: `Cosmic Being ${personas.length + 1}`,
      type: 'Mystical Guide',
      status: 'Active'
    };
    setPersonas([...personas, newPersona]);
    toast.success('New galactic persona created! ✨');
  };

  const deletePersona = (id: number) => {
    setPersonas(personas.filter(p => p.id !== id));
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
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex space-x-1">
            {[
              { id: 'journey', label: 'Cosmic Journey', icon: Star },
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
        <div className="max-w-6xl mx-auto p-6">
          {activeSection === 'journey' && (
            <div className="max-w-2xl mx-auto">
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
          )}

          {activeSection === 'personas' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground font-head">Galactic Personas</h2>
                  <p className="text-muted-foreground">Manage your cosmic identities and soul aspects</p>
                </div>
                <Button onClick={createPersona} className="retro-button">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Persona
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {personas.map((persona) => (
                  <div key={persona.id} className="retro-card">
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 bg-primary border-2 border-border rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <Button
                          onClick={() => deletePersona(persona.id)}
                          variant="secondary"
                          size="sm"
                          className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <h3 className="text-lg font-bold text-foreground font-head mb-1">{persona.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{persona.type}</p>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${persona.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`} />
                        <span className="text-xs text-muted-foreground">{persona.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'insights' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground font-head">Soul Insights</h2>
                <p className="text-muted-foreground">Cosmic wisdom and emotional intelligence from your journey</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="retro-card">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-500 border-2 border-border rounded-full flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground font-head">Emotional Resonance</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">
                      Your cosmic energy is currently aligned with deep introspection and spiritual growth.
                    </p>
                    <div className="text-2xl font-bold text-primary">87%</div>
                  </div>
                </div>

                <div className="retro-card">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-500 border-2 border-border rounded-full flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground font-head">Cosmic Energy</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">
                      High vibrational frequency detected. Your soul is ready for transformative experiences.
                    </p>
                    <div className="text-2xl font-bold text-purple-500">High</div>
                  </div>
                </div>

                <div className="retro-card">
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-green-500 border-2 border-border rounded-full flex items-center justify-center">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground font-head">Aura Stability</h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">
                      Your energetic field shows strong protective barriers and emotional resilience.
                    </p>
                    <div className="text-2xl font-bold text-green-500">Stable</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 retro-card">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground font-head mb-4 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    Recent Cosmic Revelations
                  </h3>
                  <div className="space-y-4">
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
          )}

          {activeSection === 'progress' && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground font-head">Journey Progress</h2>
                <p className="text-muted-foreground">Track your cosmic evolution and soul development</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="retro-card">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground font-head mb-4 flex items-center gap-2">
                      <Orbit className="w-5 h-5 text-primary" />
                      3D Emotional Solar System
                    </h3>
                    <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-2 border-border rounded-lg p-8 text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mx-auto mb-4 animate-pulse" />
                      <p className="text-muted-foreground text-sm">
                        Your personalized emotional universe visualization will appear here
                      </p>
                      <Button className="mt-4 retro-button" size="sm">
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Visualization
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="retro-card">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-foreground font-head mb-4">Therapeutic Goals</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border">
                        <div>
                          <p className="font-medium text-foreground">Anxiety Management</p>
                          <p className="text-sm text-muted-foreground">Daily breathing exercises</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-500">78%</div>
                          <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                            <div className="w-3/4 h-full bg-green-500 rounded-full" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border">
                        <div>
                          <p className="font-medium text-foreground">Self-Love Practice</p>
                          <p className="text-sm text-muted-foreground">Positive affirmations</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-blue-500">65%</div>
                          <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                            <div className="w-2/3 h-full bg-blue-500 rounded-full" />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-border">
                        <div>
                          <p className="font-medium text-foreground">Spiritual Connection</p>
                          <p className="text-sm text-muted-foreground">Meditation & mindfulness</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-purple-500">92%</div>
                          <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                            <div className="w-full h-full bg-purple-500 rounded-full" />
                          </div>
                        </div>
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