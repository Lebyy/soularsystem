'use client';

import { useState, useEffect } from 'react';
import { useUser, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/retroui/Button';
import { Input } from '@/components/retroui/Input';
import { Phone, Heart, Brain, History, Settings, PhoneCall, Mic, MicOff, Star, Sparkles, Moon, Sun, Plus, Trash2, User, Zap, Globe, Orbit, TrendingUp, Shield } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { PathwayCallInterface } from '@/components/pathway-call-interface';
import PersonaDataManager from '@/components/dashboard/PersonaDataManager';
import { AIDataExtractor } from '@/components/dashboard/AIDataExtractor';
import Universe3D from '@/components/3d-universe';

export default function Dashboard() {
  const { user, isLoaded } = useUser();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [activeSection, setActiveSection] = useState('pathways');
  const [persona, setPersona] = useState<{
    id: number;
    name: string;
    type: string;
    status: string;
    createdAt: string;
  } | null>(null);
  const [recentJourneys, setRecentJourneys] = useState<any[]>([]);
  const [galaxyGenerated, setGalaxyGenerated] = useState(false);
  const [galaxyData, setGalaxyData] = useState<any>(null);
  const [showGalaxyVisualization, setShowGalaxyVisualization] = useState(false);
  const [showGalaxyFromProgress, setShowGalaxyFromProgress] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedGalaxy = localStorage.getItem('personalGalaxy');
    if (savedGalaxy) {
      try {
        const parsedGalaxy = JSON.parse(savedGalaxy);
        setGalaxyData(parsedGalaxy);
        setGalaxyGenerated(true);
      } catch (error) {
        console.error('Error parsing saved galaxy:', error);
      }
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  const initiateCall = async () => {
    if (!phoneNumber.trim()) {
      toast.error('Please enter a phone number');
      return;
    }
    
    try {
      setIsCallActive(true);
      toast.success('Initiating cosmic connection...');
    } catch (error) {
      console.error('Error initiating call:', error);
      toast.error('Failed to initiate call');
      setIsCallActive(false);
    }
  };

  const endCall = () => {
    setIsCallActive(false);
    toast.success('Call ended');
  };

  const fetchRecentJourneys = async () => {
    try {
      const response = await fetch('/api/journeys');
      if (response.ok) {
        const journeys = await response.json();
        setRecentJourneys(journeys);
        
        if (galaxyGenerated && journeys.length > 0) {
          updateGalaxyWithNewData(journeys);
        }
      }
    } catch (error) {
      console.error('Error fetching journeys:', error);
    }
  };

  const generatePersonalGalaxy = async () => {
    try {
      setIsLoading(true);
      toast.loading('Creating your personalized cosmic galaxy...', { id: 'galaxy-generation' });

      // Prepare user data for OpenAI
      const userData = {
        name: user?.firstName || 'Cosmic Being',
        email: user?.emailAddresses?.[0]?.emailAddress || '',
        journeyCount: recentJourneys.length,
        recentJourneys: recentJourneys.slice(0, 3), // Include recent journey data
        preferences: {
          // Add any user preferences if available
        }
      };

      // Call OpenAI to generate personalized galaxy data
      const response = await fetch('/api/openai/generate-insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          systemPrompt: `You are SolarSystem's cosmic galaxy architect from the soularsystem platform. Create a personalized cosmic galaxy structure based on the user's data. 

          Generate a comprehensive galaxy with celestial bodies that represent different aspects of the user's journey, personality, and growth areas. Each celestial body should have meaningful symbolism and therapeutic significance.

          YOU MUST RETURN YOUR RESPONSE IN THE EXACT JSON FORMAT SPECIFIED BELOW:

          {
            "galaxy": {
              "name": "string - personalized galaxy name",
              "description": "string - meaningful description of their cosmic journey",
              "theme": "string - overall theme/energy of their galaxy",
              "celestialBodies": [
                {
                  "id": "string - unique identifier",
                  "name": "string - meaningful name",
                  "type": "string - star/planet/moon/nebula/asteroid",
                  "position": {"x": number, "y": number, "z": number},
                  "color": "string - hex color",
                  "size": number,
                  "description": "string - what this represents in their journey",
                  "symbolism": "string - deeper meaning and therapeutic significance",
                  "traits": ["array of strings - associated traits/aspects"]
                }
              ],
              "connections": [
                {
                  "from": "string - celestial body id",
                  "to": "string - celestial body id",
                  "strength": number,
                  "meaning": "string - what this connection represents"
                }
              ],
              "insights": {
                "strengths": ["array of strings - identified strengths"],
                "growthAreas": ["array of strings - areas for development"],
                "cosmicMessage": "string - personalized message about their journey"
              }
            }
          }

          Create 5-8 celestial bodies that represent different aspects like: core self, emotional landscape, relationships, growth areas, dreams/aspirations, challenges overcome, etc.`,
          userPrompt: `Create a personalized cosmic galaxy for this user: ${JSON.stringify(userData)}`,
          temperature: 0.7
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate galaxy');
      }

      const { insights } = await response.json();
      const galaxyData = insights.galaxy;

      // Add the center persona (user) if not already included
      const centerPersona = {
        id: 'center-self',
        name: user?.firstName || 'Cosmic Being',
        type: 'star',
        position: { x: 0, y: 0, z: 0 },
        color: '#8B5CF6',
        size: 2.5,
        description: 'Your core essence - the central star of your cosmic journey',
        symbolism: 'The radiant center of your universe, representing your authentic self and inner light',
        traits: ['core-self', 'authenticity', 'inner-light']
      };

      const newGalaxy = {
        name: galaxyData.name || `${user?.firstName || 'Cosmic'} Galaxy`,
        description: galaxyData.description || 'A personalized cosmic journey',
        theme: galaxyData.theme || 'Personal Growth',
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        journeyCount: recentJourneys.length,
        centerPersona,
        celestialBodies: [centerPersona, ...(galaxyData.celestialBodies || [])],
        connections: galaxyData.connections || [],
        insights: galaxyData.insights || {
          strengths: ['Unique cosmic energy'],
          growthAreas: ['Continued exploration'],
          cosmicMessage: 'Your journey through the cosmos is just beginning.'
        },
        aiGenerated: true
      };

      setGalaxyData(newGalaxy);
      setGalaxyGenerated(true);
      localStorage.setItem('personalGalaxy', JSON.stringify(newGalaxy));
      
      toast.success('Your personalized cosmic galaxy has been created!', { id: 'galaxy-generation' });
      
      // Show insights to user
      if (newGalaxy.insights.cosmicMessage) {
        setTimeout(() => {
          toast.success(`Cosmic Message: ${newGalaxy.insights.cosmicMessage}`, { 
            duration: 6000,
            id: 'cosmic-message'
          });
        }, 1000);
      }

    } catch (error) {
      console.error('Error generating galaxy:', error);
      toast.error('Failed to generate galaxy. Creating a basic version...', { id: 'galaxy-generation' });
      
      // Fallback to basic galaxy
      const basicGalaxy = {
        name: `${user?.firstName || 'Cosmic'} Galaxy`,
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        journeyCount: recentJourneys.length,
        centerPersona: {
          id: Date.now(),
          name: user?.firstName || 'Cosmic Being',
          type: 'center',
          position: { x: 0, y: 0, z: 0 },
          color: '#8B5CF6',
          size: 2
        }
      };

      setGalaxyData(basicGalaxy);
      setGalaxyGenerated(true);
      localStorage.setItem('personalGalaxy', JSON.stringify(basicGalaxy));
    } finally {
      setIsLoading(false);
    }
  };

  const updateGalaxyWithNewData = (journeyData: any[]) => {
    if (!galaxyGenerated || !galaxyData) return;

    const updatedGalaxy = {
      ...galaxyData,
      lastUpdated: new Date().toISOString(),
      journeyCount: journeyData.length,
      journeys: journeyData.map((journey, index) => ({
        id: journey.id || index,
        name: journey.title || `Journey ${index + 1}`,
        position: {
          x: Math.cos(index * 0.5) * (3 + index * 0.5),
          y: Math.sin(index * 0.3) * 2,
          z: Math.sin(index * 0.5) * (3 + index * 0.5)
        },
        color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'][index % 5],
        size: 0.8 + (journey.insights?.length || 0) * 0.1
      }))
    };

    setGalaxyData(updatedGalaxy);
    localStorage.setItem('personalGalaxy', JSON.stringify(updatedGalaxy));
  };

  const toggleGalaxyVisualization = () => {
    setShowGalaxyVisualization(!showGalaxyVisualization);
    if (!showGalaxyVisualization) {
      fetchRecentJourneys();
    }
  };

  const handleJourneyProgressClick = async () => {
    if (!galaxyGenerated) {
      // Auto-generate galaxy using OpenAI if it doesn't exist
      await generatePersonalGalaxy();
    }
    
    // Show the galaxy visualization
    setShowGalaxyFromProgress(true);
    fetchRecentJourneys();
  };

  useEffect(() => {
    if (activeSection === 'journeys') {
      fetchRecentJourneys();
    }
  }, [user, activeSection]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const createPersona = () => {
    const newPersona = {
      id: Date.now(),
      name: `Persona ${Date.now()}`,
      type: 'Cosmic Being',
      status: 'Active',
      createdAt: new Date().toISOString()
    };
    setPersona(newPersona);
    toast.success('New persona created!');
  };

  const deletePersona = () => {
    setPersona(null);
    toast.success('Persona deleted');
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

      {/* Tab Navigation */}
      <div className="border-b-2 border-border bg-background/50 backdrop-blur-sm">
        <div className="flex justify-center px-6">
          <div className="flex space-x-1">
            {[
              { id: 'pathways', label: 'Therapeutic Pathways', icon: PhoneCall },
              { id: 'personas', label: 'Galactic Personas', icon: User },
              { id: 'progress', label: 'Journey Progress', icon: TrendingUp },
              { id: 'journeys', label: 'Recent Cosmic Journeys', icon: Star }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'progress') {
                    handleJourneyProgressClick();
                  } else {
                    setActiveSection(tab.id);
                  }
                }}
                className={`flex items-center gap-2 px-4 py-3 font-head transition-colors ${
                  activeSection === tab.id || (tab.id === 'progress' && showGalaxyFromProgress)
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

          {/* Pathways Section */}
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

          {/* Personas Section */}
          {activeSection === 'personas' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-6xl">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-foreground font-head mb-3">Galactic Personas</h2>
                  <p className="text-muted-foreground text-lg">Manage your cosmic identity and soul essence data</p>
                  <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
                </div>
                <PersonaDataManager />
              </div>
            </div>
          )}

          {/* Progress Section */}
          {activeSection === 'progress' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-6xl">
                <div className="mb-6 text-center">
                  <h2 className="text-2xl font-bold text-foreground font-head">Journey Progress</h2>
                  <p className="text-muted-foreground">Immersive 3D visualizations of your cosmic evolution</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Personal Galaxy Card */}
                  <div className="retro-card">
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-foreground font-head mb-4 flex items-center justify-center gap-2">
                        <Orbit className="w-5 h-5 text-primary" />
                        Personal Galaxy
                      </h3>
                      <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border-2 border-border rounded-lg p-8 text-center min-h-[300px] flex flex-col justify-center">
                        {galaxyGenerated ? (
                          <>
                            <div className="relative mb-6">
                              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-full mx-auto animate-pulse shadow-lg" />
                              <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
                                <div className="w-2 h-2 bg-yellow-300 rounded-full animate-twinkle" />
                              </div>
                              <div className="absolute bottom-2 right-2">
                                <div className="w-3 h-3 bg-green-300 rounded-full animate-ping" />
                              </div>
                              <div className="absolute top-1/2 left-2">
                                <div className="w-2 h-2 bg-blue-300 rounded-full animate-twinkle" />
                              </div>
                            </div>
                            <h4 className="text-sm font-semibold text-primary mb-2">{galaxyData?.name}</h4>
                            <p className="text-muted-foreground text-xs mb-2">
                              Created: {galaxyData?.createdAt ? new Date(galaxyData.createdAt).toLocaleDateString() : 'Unknown'}
                            </p>
                            <p className="text-muted-foreground text-xs mb-4">
                              Journeys: {galaxyData?.journeyCount || 0} • Last Updated: {galaxyData?.lastUpdated ? new Date(galaxyData.lastUpdated).toLocaleDateString() : 'Never'}
                            </p>
                            <div className="space-y-2">
                              <Button 
                                className="retro-button w-full" 
                                size="sm"
                                onClick={toggleGalaxyVisualization}
                              >
                                <Globe className="w-4 h-4 mr-2" />
                                {showGalaxyVisualization ? 'Hide Galaxy' : 'Explore Galaxy'}
                              </Button>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="relative mb-6">
                              <div className="w-20 h-20 border-4 border-dashed border-muted-foreground/30 rounded-full mx-auto flex items-center justify-center">
                                <Sparkles className="w-8 h-8 text-muted-foreground/50" />
                              </div>
                            </div>
                            <p className="text-muted-foreground text-sm mb-4">
                              Generate your personal galaxy - a unique 3D universe reflecting your therapeutic journey and emotional growth
                            </p>
                            <Button 
                              className="retro-button" 
                              size="sm"
                              onClick={generatePersonalGalaxy}
                            >
                              <Star className="w-4 h-4 mr-2" />
                              Generate My Galaxy
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Other visualization cards */}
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

          {/* Galaxy Visualization Modal */}
          {showGalaxyVisualization && galaxyGenerated && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-background border-2 border-border rounded-lg w-full max-w-6xl h-[80vh] relative">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground font-head flex items-center gap-2">
                      <Orbit className="w-5 h-5 text-primary" />
                      {galaxyData?.name || 'Your Personal Galaxy'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Explore your therapeutic universe in 3D
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowGalaxyVisualization(false)}
                  >
                    Close
                  </Button>
                </div>
                <div className="h-[calc(100%-80px)] w-full">
                   <Universe3D 
                     galaxy={galaxyData || {
                       name: 'Loading Galaxy',
                       celestialBodies: [],
                       connections: [],
                       insights: { strengths: [], growthAreas: [], cosmicMessage: '' }
                     }}
                   />
                 </div>
              </div>
            </div>
          )}

          {/* Journey Progress Galaxy Visualization */}
          {showGalaxyFromProgress && galaxyGenerated && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-background border-2 border-border rounded-lg w-full max-w-6xl h-[80vh] relative">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground font-head flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Journey Progress Galaxy
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Your therapeutic universe reflecting your growth journey
                    </p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowGalaxyFromProgress(false)}
                  >
                    Close
                  </Button>
                </div>
                <div className="h-[calc(100%-80px)] w-full">
                   <Universe3D 
                     galaxy={galaxyData || {
                       name: 'Loading Galaxy',
                       celestialBodies: [],
                       connections: [],
                       insights: { strengths: [], growthAreas: [], cosmicMessage: '' }
                     }}
                   />
                 </div>
              </div>
            </div>
          )}

          {/* Journeys Section */}
          {activeSection === 'journeys' && (
            <div className="flex justify-center items-start min-h-full">
              <div className="w-full max-w-6xl">
                <div className="mb-6 text-center">
                  <h2 className="text-2xl font-bold text-foreground font-head flex items-center justify-center gap-2">
                    <Star className="w-6 h-6 text-yellow-500" />
                    Recent Cosmic Journeys
                  </h2>
                  <p className="text-muted-foreground">Your latest therapeutic adventures through the galaxy of healing</p>
                  <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="retro-card bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20">
                    <div className="p-4 text-center">
                      <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <h3 className="font-semibold text-sm mb-1">Total Journeys</h3>
                      <p className="text-2xl font-bold text-primary">{recentJourneys.length}</p>
                      <p className="text-xs text-muted-foreground">Cosmic Adventures</p>
                    </div>
                  </div>
                  <div className="retro-card bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
                    <div className="p-4 text-center">
                      <Sparkles className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <h3 className="font-semibold text-sm mb-1">Completed Constellations</h3>
                      <p className="text-2xl font-bold text-green-600">
                        {recentJourneys.filter(j => j.callDetails?.status === 'completed').length}
                      </p>
                      <p className="text-xs text-muted-foreground">Stellar Achievements</p>
                    </div>
                  </div>
                  <div className="retro-card bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
                    <div className="p-4 text-center">
                      <Brain className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <h3 className="font-semibold text-sm mb-1">Insights Discovered</h3>
                      <p className="text-2xl font-bold text-blue-600">
                        {recentJourneys.reduce((total, j) => {
                          return total + (j.insights?.length || 0);
                        }, 0)}
                      </p>
                      <p className="text-xs text-muted-foreground">Cosmic Revelations</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {recentJourneys.length > 0 ? (
                     recentJourneys.map((journey, index) => {
                       const statusColor = journey.callDetails?.status === 'completed' ? 'text-green-600' : 
                                         journey.callDetails?.status === 'in-progress' ? 'text-yellow-600' : 'text-blue-600';
                       const bgColor = journey.callDetails?.status === 'completed' ? 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20' : 
                                     journey.callDetails?.status === 'in-progress' ? 'from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20' : 
                                     'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20';

                       return (
                         <div key={journey.id || index} className={`retro-card bg-gradient-to-br ${bgColor}`}>
                           <div className="p-6">
                             <div className="flex items-start justify-between mb-4">
                               <div className="flex items-center space-x-2">
                                 <Star className="h-5 w-5 text-yellow-500" />
                                 <h3 className="font-semibold text-foreground text-sm">
                                   {journey.title || `Journey ${index + 1}`}
                                 </h3>
                               </div>
                               <span className={`text-xs px-2 py-1 rounded-full bg-background/50 ${statusColor}`}>
                                 {journey.callDetails?.status || 'unknown'}
                               </span>
                             </div>
                             
                             <div className="space-y-2 text-xs text-muted-foreground">
                               <div className="flex items-center space-x-2">
                                 <Phone className="h-3 w-3" />
                                 <span>Duration: {journey.callDetails?.duration || 'N/A'}</span>
                               </div>
                               <div className="flex items-center space-x-2">
                                 <Brain className="h-3 w-3" />
                                 <span>Insights: {journey.insights?.length || 0}</span>
                               </div>
                               <div className="flex items-center space-x-2">
                                 <Heart className="h-3 w-3" />
                                 <span>Emotions: {journey.emotions?.length || 0}</span>
                               </div>
                             </div>

                             {journey.summary && (
                               <div className="mt-3 p-2 bg-background/30 rounded text-xs text-muted-foreground">
                                 <p className="line-clamp-2">{journey.summary}</p>
                               </div>
                             )}

                             <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                               <span>{journey.date ? new Date(journey.date).toLocaleDateString() : 'Unknown date'}</span>
                               <Button size="sm" variant="outline" className="text-xs h-6">
                                 View Details
                               </Button>
                             </div>
                           </div>
                         </div>
                       );
                     })
                   ) : (
                     <div className="col-span-full text-center py-12">
                       <Star className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                       <h3 className="text-lg font-semibold text-muted-foreground mb-2">No Cosmic Journeys Yet</h3>
                       <p className="text-muted-foreground">Start your first therapeutic pathway to see your journeys here!</p>
                       <Button 
                         className="retro-button mt-4" 
                         onClick={() => setActiveSection('pathways')}
                       >
                         <PhoneCall className="w-4 h-4 mr-2" />
                         Begin Your Journey
                       </Button>
                     </div>
                   )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}