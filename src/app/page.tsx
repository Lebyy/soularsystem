'use client';

import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import { Button } from '@/components/retroui/Button';

import { Phone, Heart, Brain, Users, Star, Shield, Zap, Globe, Sparkles, Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Home() {
  const { isSignedIn } = useUser();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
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

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-background/95 backdrop-blur-sm border-b-2 border-border relative z-50">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Star className="w-8 h-8 text-primary" />
            <Sparkles className="w-4 h-4 text-accent absolute -top-1 -right-1" />
          </div>
          <span className="text-2xl font-bold text-foreground font-head">
            SoularSystem
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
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
      <section className="relative px-6 py-20 overflow-hidden" style={{
        background: 'linear-gradient(to bottom right, hsl(var(--cosmic-primary)), hsl(var(--cosmic-secondary)), hsl(var(--cosmic-tertiary)))'
      }}>
        {/* Cosmic Background Elements */}
        <div className="absolute inset-0 opacity-20">
          {/* Floating Cosmic Particles */}
            {[
              { left: 10, top: 20, delay: 0.5, duration: 3 },
              { left: 25, top: 15, delay: 1.2, duration: 2.5 },
              { left: 40, top: 30, delay: 0.8, duration: 4 },
              { left: 60, top: 10, delay: 1.8, duration: 3.5 },
              { left: 75, top: 25, delay: 0.3, duration: 2.8 },
              { left: 85, top: 40, delay: 2.1, duration: 3.2 },
              { left: 15, top: 50, delay: 1.5, duration: 2.2 },
              { left: 35, top: 60, delay: 0.7, duration: 4.2 },
              { left: 55, top: 70, delay: 1.9, duration: 2.9 },
              { left: 80, top: 65, delay: 0.4, duration: 3.8 },
              { left: 5, top: 80, delay: 1.3, duration: 2.6 },
              { left: 30, top: 85, delay: 2.2, duration: 3.1 },
              { left: 65, top: 90, delay: 0.9, duration: 2.4 },
              { left: 90, top: 75, delay: 1.6, duration: 3.6 },
              { left: 20, top: 5, delay: 0.6, duration: 2.7 },
              { left: 45, top: 45, delay: 1.4, duration: 3.3 },
              { left: 70, top: 55, delay: 2.0, duration: 2.3 },
              { left: 12, top: 35, delay: 0.2, duration: 4.1 },
              { left: 38, top: 75, delay: 1.7, duration: 2.8 },
              { left: 62, top: 20, delay: 1.1, duration: 3.4 },
              { left: 88, top: 50, delay: 0.1, duration: 2.1 },
              { left: 8, top: 65, delay: 1.0, duration: 3.7 },
              { left: 28, top: 40, delay: 2.3, duration: 2.5 },
              { left: 52, top: 85, delay: 0.8, duration: 3.0 },
              { left: 78, top: 15, delay: 1.8, duration: 2.9 }
            ].map((particle, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  animationDelay: `${particle.delay}s`,
                  animationDuration: `${particle.duration}s`,
                }}
              />
            ))}
            
            {/* Larger Cosmic Bodies */}
            {[
              { left: 15, top: 25, type: 'yellow', delay: 0.5, duration: 2.5 },
              { left: 35, top: 15, type: 'blue', delay: 1.0, duration: 3.0 },
              { left: 55, top: 35, type: 'purple', delay: 1.5, duration: 2.0 },
              { left: 75, top: 20, type: 'yellow', delay: 0.8, duration: 3.5 },
              { left: 25, top: 60, type: 'blue', delay: 1.2, duration: 2.8 },
              { left: 65, top: 70, type: 'purple', delay: 0.3, duration: 3.2 },
              { left: 85, top: 55, type: 'yellow', delay: 1.8, duration: 2.3 },
              { left: 10, top: 75, type: 'blue', delay: 0.7, duration: 3.8 },
              { left: 45, top: 80, type: 'purple', delay: 1.3, duration: 2.6 },
              { left: 80, top: 85, type: 'yellow', delay: 2.0, duration: 3.1 },
              { left: 20, top: 45, type: 'blue', delay: 0.4, duration: 2.9 },
              { left: 60, top: 50, type: 'purple', delay: 1.6, duration: 3.4 },
              { left: 90, top: 30, type: 'yellow', delay: 0.9, duration: 2.2 },
              { left: 5, top: 40, type: 'blue', delay: 1.4, duration: 3.6 },
              { left: 40, top: 65, type: 'purple', delay: 0.6, duration: 2.7 }
            ].map((cosmic, i) => (
              <div
                key={`cosmic-${i}`}
                className={`absolute rounded-full animate-pulse ${
                  cosmic.type === 'yellow' ? 'w-2 h-2' :
                  cosmic.type === 'blue' ? 'w-1.5 h-1.5' :
                  'w-3 h-3'
                }`}
                style={{
                  left: `${cosmic.left}%`,
                  top: `${cosmic.top}%`,
                  animationDelay: `${cosmic.delay}s`,
                  backgroundColor: cosmic.type === 'yellow' ? 'hsl(var(--cosmic-star))' :
                                 cosmic.type === 'blue' ? 'hsl(var(--cosmic-galaxy))' :
                                 'hsl(var(--cosmic-nebula))',
                  animationDuration: `${cosmic.duration}s`,
                }}
              />
            ))}

          {/* Floating Galaxy Spirals */}
          <div className="absolute top-10 left-10 w-20 h-20 opacity-30">
            <div className="w-full h-full border-2 rounded-full animate-spin" style={{ 
              animationDuration: '20s',
              borderColor: 'hsl(var(--cosmic-nebula))'
            }}>
              <div className="absolute top-2 left-2 w-2 h-2 rounded-full" style={{
                backgroundColor: 'hsl(var(--cosmic-nebula))'
              }}></div>
              <div className="absolute bottom-2 right-2 w-1 h-1 rounded-full" style={{
                backgroundColor: 'hsl(var(--cosmic-galaxy))'
              }}></div>
            </div>
          </div>
          
          <div className="absolute bottom-20 right-20 w-16 h-16 opacity-20">
            <div className="w-full h-full border rounded-full animate-spin" style={{ 
              animationDuration: '15s', 
              animationDirection: 'reverse',
              borderColor: 'hsl(var(--cosmic-galaxy))'
            }}>
              <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full" style={{
                backgroundColor: 'hsl(var(--cosmic-galaxy))'
              }}></div>
              <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full" style={{
                backgroundColor: 'hsl(var(--cosmic-tertiary))'
              }}></div>
            </div>
          </div>

          {/* Shooting Stars */}
          <div className="absolute top-1/4 left-0 w-1 h-1 rounded-full animate-ping" style={{ 
            animationDelay: '1s',
            backgroundColor: 'hsl(var(--cosmic-comet))'
          }}>
            <div className="absolute w-20 h-0.5 -translate-y-0.5 animate-pulse" style={{
              background: 'linear-gradient(to right, hsl(var(--cosmic-comet)), transparent)'
            }}></div>
          </div>
          
          <div className="absolute top-3/4 right-0 w-1 h-1 rounded-full animate-ping" style={{ 
            animationDelay: '3s',
            backgroundColor: 'hsl(var(--cosmic-star))'
          }}>
            <div className="absolute w-16 h-0.5 -translate-y-0.5 animate-pulse" style={{
              background: 'linear-gradient(to left, hsl(var(--cosmic-star)), transparent)'
            }}></div>
          </div>
          
          {/* Halley's Comet Animation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="comet-container">
              <div className="comet">
                <div className="comet-head"></div>
                <div className="comet-tail"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="retro-card p-12 mb-8 bg-background/98 backdrop-blur-md border-2 border-border/50 shadow-2xl">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-border flex items-center justify-center retro-shadow" style={{
                  background: 'linear-gradient(to bottom right, hsl(var(--cosmic-nebula)), hsl(var(--cosmic-tertiary)))'
                }}>
                  <Star className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="relative">
                  <Sparkles className="w-6 h-6 text-primary absolute -top-2 -right-2 animate-pulse drop-shadow-lg" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/30 rounded-full animate-ping" style={{ animationDelay: '0.3s' }}></div>
                </div>
                <div className="relative">
                  <Moon className="w-4 h-4 text-accent absolute -bottom-1 -left-1 animate-pulse delay-300 drop-shadow-lg" />
                  <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-accent/20 rounded-full animate-ping" style={{ animationDelay: '0.7s' }}></div>
                </div>
              </div>
            </div>
            
            {/* Constellation Lines */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 opacity-30">
              <svg width="200" height="100" className="animate-pulse">
                <defs>
                  <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--cosmic-star))" stopOpacity="0.8"/>
                    <stop offset="50%" stopColor="hsl(var(--cosmic-nebula))" stopOpacity="0.6"/>
                    <stop offset="100%" stopColor="hsl(var(--cosmic-galaxy))" stopOpacity="0.4"/>
                  </linearGradient>
                </defs>
                <line x1="20" y1="20" x2="60" y2="40" stroke="url(#starGradient)" strokeWidth="1" className="animate-pulse"/>
                <line x1="60" y1="40" x2="100" y2="20" stroke="url(#starGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '0.5s' }}/>
                <line x1="100" y1="20" x2="140" y2="50" stroke="url(#starGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '1s' }}/>
                <line x1="140" y1="50" x2="180" y2="30" stroke="url(#starGradient)" strokeWidth="1" className="animate-pulse" style={{ animationDelay: '1.5s' }}/>
                <circle cx="20" cy="20" r="2" fill="hsl(var(--cosmic-star))" className="animate-pulse"/>
                <circle cx="60" cy="40" r="1.5" fill="hsl(var(--cosmic-nebula))" className="animate-pulse" style={{ animationDelay: '0.5s' }}/>
                <circle cx="100" cy="20" r="2" fill="hsl(var(--cosmic-galaxy))" className="animate-pulse" style={{ animationDelay: '1s' }}/>
                <circle cx="140" cy="50" r="1.5" fill="hsl(var(--cosmic-star))" className="animate-pulse" style={{ animationDelay: '1.5s' }}/>
                <circle cx="180" cy="30" r="2" fill="hsl(var(--cosmic-nebula))" className="animate-pulse" style={{ animationDelay: '2s' }}/>
              </svg>
            </div>
            <h1 className="text-6xl font-bold text-foreground mb-6 leading-tight font-head">
              Navigate your cosmic
              <span className="block text-[hsl(var(--cosmic-star))]">
                journey within ✨
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto font-medium">
              Your personal AI companion in the vast universe of consciousness. 
              Explore the depths of your soul with cosmic guidance and stellar support.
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
            <div className="retro-card p-6 text-center bg-background/90 backdrop-blur-sm">
              <div className="text-3xl mb-2">🌌</div>
              <p className="text-sm font-medium text-foreground">Galaxy</p>
            </div>
            <div className="retro-card p-6 text-center bg-background/90 backdrop-blur-sm">
              <div className="text-3xl mb-2">⭐</div>
              <p className="text-sm font-medium text-foreground">Stellar</p>
            </div>
            <div className="retro-card p-6 text-center bg-background/90 backdrop-blur-sm">
              <div className="text-3xl mb-2">🌙</div>
              <p className="text-sm font-medium text-foreground">Lunar</p>
            </div>
            <div className="retro-card p-6 text-center bg-background/90 backdrop-blur-sm">
              <div className="text-3xl mb-2">🪐</div>
              <p className="text-sm font-medium text-foreground">Cosmic</p>
            </div>
            <div className="retro-card p-6 text-center bg-background/90 backdrop-blur-sm">
              <div className="text-3xl mb-2">✨</div>
              <p className="text-sm font-medium text-foreground">Mystical</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 font-head">
              Why Choose SoularSystem? 🌌
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the cosmic features that make your inner journey extraordinary
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="retro-card p-6 hover:translate-y-[-2px] transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
              <div className="relative w-12 h-12 bg-primary border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm group-hover:bg-primary/90 transition-all duration-300">
                <Phone className="w-6 h-6 text-primary-foreground group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-primary/20 rounded-lg animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head group-hover:text-primary transition-colors duration-300">Cosmic Conversations 🛸</h3>
              <p className="text-muted-foreground text-sm group-hover:text-foreground/80 transition-colors duration-300">
                Connect with AI companions that understand the universe within you
              </p>
            </div>

            <div className="retro-card p-6 hover:translate-y-[-2px] transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20 group">
              <div className="relative w-12 h-12 bg-secondary border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm group-hover:bg-secondary/90 transition-all duration-300">
                <Moon className="w-6 h-6 text-secondary-foreground group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-secondary/20 rounded-lg animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head group-hover:text-secondary transition-colors duration-300">Stellar Support 🌙</h3>
              <p className="text-muted-foreground text-sm group-hover:text-foreground/80 transition-colors duration-300">
                24/7 guidance from your personal constellation of care
              </p>
            </div>

            <div className="retro-card p-6 hover:translate-y-[-2px] transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 group">
              <div className="relative w-12 h-12 bg-accent border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm group-hover:bg-accent/90 transition-all duration-300">
                <Sparkles className="w-6 h-6 text-accent-foreground group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-accent/20 rounded-lg animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head group-hover:text-accent transition-colors duration-300">Instant Enlightenment ⚡</h3>
              <p className="text-muted-foreground text-sm group-hover:text-foreground/80 transition-colors duration-300">
                Immediate access to wisdom when your soul needs guidance most
              </p>
            </div>

            <div className="retro-card p-6 hover:translate-y-[-2px] transition-all duration-300 hover:shadow-lg hover:shadow-muted/20 group">
              <div className="relative w-12 h-12 bg-muted border-2 border-black rounded-lg flex items-center justify-center mb-4 retro-shadow-sm group-hover:bg-muted/90 transition-all duration-300">
                <Globe className="w-6 h-6 text-muted-foreground group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-muted/20 rounded-lg animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-head group-hover:text-muted-foreground transition-colors duration-300">Universal Understanding 🌍</h3>
              <p className="text-muted-foreground text-sm group-hover:text-foreground/80 transition-colors duration-300">
                Transcendent support that honors all paths in the cosmic journey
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
              Ready to Explore Your Inner Galaxy? 🚀
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join cosmic travelers who have discovered their inner universe through SoularSystem. 
              Your stellar journey of self-discovery begins with a single connection.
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
                <div className="relative">
                  <Star className="w-6 h-6 text-primary" />
                  <Sparkles className="w-3 h-3 text-accent absolute -top-1 -right-1" />
                </div>
                <span className="text-xl font-bold text-foreground font-head">SoularSystem</span>
              </div>
              <p className="text-muted-foreground">
                Your cosmic companion for inner exploration and stellar self-discovery.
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
