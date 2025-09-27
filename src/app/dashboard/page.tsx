'use client';

import { useState } from 'react';
import { useUser, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/retroui/Button';
import { Input } from '@/components/retroui/Input';

import { Phone, Heart, Brain, History, Settings, PhoneCall, Mic, MicOff } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user } = useUser();
  const [isCallActive, setIsCallActive] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const initiateCall = async () => {
    if (!phoneNumber) {
      toast.error('Please enter a phone number');
      return;
    }

    try {
      setIsCallActive(true);
      toast.success('Initiating call... Please wait');
      
      // Here we would integrate with Bland AI
      // For now, we'll simulate the call
      setTimeout(() => {
        toast.success('Call connected! 📞');
      }, 2000);
      
    } catch (error) {
      toast.error('Failed to initiate call');
      setIsCallActive(false);
    }
  };

  const endCall = () => {
    setIsCallActive(false);
    toast.success('Call ended');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-white border-b-4 border-black">
        <Link href="/" className="flex items-center space-x-2">
          <Heart className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-foreground font-head">
            MindFriend
          </span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <span className="text-muted-foreground font-head">Welcome, {user?.firstName}! 👋</span>
          <UserButton afterSignOutUrl="/" />
        </div>
      </nav>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground font-head">
            Your Wellness Dashboard 🌟💖
          </h1>
          <p className="text-muted-foreground text-lg">
            Take care of your mental health with AI-powered support
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Call Interface */}
          <div className="lg:col-span-2">
            <div className="retro-card h-full">
              <div className="p-6 border-b-2 border-black">
                <h2 className="text-xl font-bold text-foreground mb-2 font-head flex items-center gap-2">
                  <PhoneCall className="w-6 h-6" />
                  AI Voice Support 📞
                </h2>
                <p className="text-muted-foreground">
                  Connect with our AI-powered mental health support system
                </p>
              </div>
              <div className="p-6">
                {!isCallActive ? (
                  <div className="text-center py-12">
                    <div className="w-32 h-32 bg-primary border-4 border-black rounded-full flex items-center justify-center mx-auto mb-6 retro-shadow">
                      <Phone className="w-16 h-16 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4 font-head">Ready to Connect?</h3>
                    <p className="text-muted-foreground mb-6">
                      Start a conversation with our AI mental health companion
                    </p>
                    
                    <div className="max-w-md mx-auto mb-6">
                      <Input
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="text-center text-lg font-head border-black focus:border-primary bg-background text-foreground"
                      />
                    </div>
                    
                    <Button onClick={initiateCall} size="lg" className="px-12 retro-button">
                      <Phone className="w-5 h-5 mr-2" />
                      Start Call
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-secondary border-4 border-black rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse retro-shadow">
                      <Mic className="w-12 h-12 text-secondary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2 font-head">Call Active</h3>
                    <p className="text-muted-foreground mb-6">You're connected with our AI support</p>
                    <Button onClick={endCall} variant="secondary" size="lg" className="bg-destructive hover:bg-destructive/90 text-destructive-foreground border-destructive">
                      <MicOff className="w-5 h-5 mr-2" />
                      End Call
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Emotional Insights */}
            <div className="retro-card mb-6">
              <div className="p-6 border-b-2 border-black">
                <h2 className="text-xl font-bold text-foreground mb-2 font-head flex items-center gap-2">
                  <Brain className="w-6 h-6" />
                  Your Emotional Journey 🌱
                </h2>
                <p className="text-muted-foreground">
                  Track your emotional patterns and growth over time
                </p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-primary border-2 border-black rounded-lg retro-shadow-sm">
                    <div className="text-3xl mb-2">😊</div>
                    <p className="text-sm font-semibold text-primary-foreground font-head">Happy</p>
                    <p className="text-xs text-primary-foreground">Today</p>
                  </div>
                  <div className="text-center p-4 bg-secondary border-2 border-black rounded-lg retro-shadow-sm">
                    <div className="text-3xl mb-2">😌</div>
                    <p className="text-sm font-semibold text-secondary-foreground font-head">Calm</p>
                    <p className="text-xs text-secondary-foreground">Yesterday</p>
                  </div>
                  <div className="text-center p-4 bg-accent border-2 border-black rounded-lg retro-shadow-sm">
                    <div className="text-3xl mb-2">💪</div>
                    <p className="text-sm font-semibold text-accent-foreground font-head">Strong</p>
                    <p className="text-xs text-accent-foreground">This Week</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="retro-card">
              <div className="p-6 border-b-2 border-black">
                <h2 className="text-xl font-bold text-foreground font-head">Quick Actions ⚡</h2>
              </div>
              <div className="p-6 space-y-3">
                <Button variant="outline" className="w-full justify-start font-head">
                  <History className="w-4 h-4 mr-2" />
                  Call History
                </Button>
                <Button variant="outline" className="w-full justify-start font-head">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" className="w-full justify-start font-head">
                  <Heart className="w-4 h-4 mr-2" />
                  Wellness Tips
                </Button>
              </div>
            </div>

            {/* Daily Affirmation */}
            <div className="retro-card bg-primary">
              <div className="p-6 border-b-2 border-black">
                <h2 className="text-xl font-bold text-primary-foreground font-head">Daily Affirmation ✨</h2>
                <p className="text-primary-foreground/80">
                  "Today I am taking care of my mental health and being kind to myself."
                </p>
              </div>
              <div className="p-6 bg-background border-2 border-black rounded-b-lg">
                <p className="text-muted-foreground italic text-center">
                  "You are stronger than you think, braver than you feel, and more loved than you know."
                </p>
                <div className="text-center mt-4 text-2xl">🪷</div>
              </div>
            </div>

            {/* Emergency Support */}
            <div className="retro-card bg-destructive/10 border-destructive">
              <div className="p-6 border-b-2 border-destructive">
                <h2 className="text-xl font-bold text-destructive font-head">Emergency Support 🚨</h2>
              </div>
              <div className="p-6">
                <p className="text-destructive/80 text-sm mb-4">
                  If you're in crisis, please reach out immediately:
                </p>
                <Button variant="secondary" className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground border-destructive">
                  Emergency Hotline: 988
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}