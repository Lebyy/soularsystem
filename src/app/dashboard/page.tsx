'use client';

import { useState } from 'react';
import { useUser, UserButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 bg-white/80 backdrop-blur-sm border-b border-purple-200">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            MindFriend
          </span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <span className="text-gray-600">Welcome, {user?.firstName}! 👋</span>
          <UserButton afterSignOutUrl="/" />
        </div>
      </nav>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Your Wellness Dashboard 🌟💖
          </h1>
          <p className="text-gray-600 text-lg">
            Take care of your mental health with AI-powered support
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Call Interface */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="w-6 h-6" />
                  Voice Call Support 💬
                </CardTitle>
                <CardDescription>
                  Connect with AI-powered emotional support in Bengali or English
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!isCallActive ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors"
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <Button 
                        onClick={initiateCall}
                        size="lg" 
                        className="w-full"
                        disabled={!phoneNumber}
                      >
                        <PhoneCall className="w-5 h-5 mr-2" />
                        Start Call in English
                      </Button>
                      <Button 
                        onClick={initiateCall}
                        variant="secondary" 
                        size="lg" 
                        className="w-full"
                        disabled={!phoneNumber}
                      >
                        <PhoneCall className="w-5 h-5 mr-2" />
                        বাংলায় কল করুন
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <Mic className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Call Active</h3>
                    <p className="text-gray-600 mb-6">You're connected with our AI support</p>
                    <Button onClick={endCall} variant="destructive" size="lg">
                      <MicOff className="w-5 h-5 mr-2" />
                      End Call
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Emotional Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-6 h-6" />
                  Your Emotional Journey 🌱
                </CardTitle>
                <CardDescription>
                  Track your emotional patterns and growth over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl">
                    <div className="text-3xl mb-2">😊</div>
                    <div className="font-semibold text-green-700">Happy</div>
                    <div className="text-sm text-green-600">65% this week</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl">
                    <div className="text-3xl mb-2">😌</div>
                    <div className="font-semibold text-blue-700">Calm</div>
                    <div className="text-sm text-blue-600">25% this week</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl">
                    <div className="text-3xl mb-2">😔</div>
                    <div className="font-semibold text-yellow-700">Stressed</div>
                    <div className="text-sm text-yellow-600">10% this week</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions ⚡</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <History className="w-4 h-4 mr-2" />
                  Call History
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Heart className="w-4 h-4 mr-2" />
                  Wellness Tips
                </Button>
              </CardContent>
            </Card>

            {/* Daily Affirmation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-white">Daily Affirmation ✨</CardTitle>
                <CardDescription className="text-white/80">
                  "Today I am taking care of my mental health and being kind to myself."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 italic text-center">
                  "You are stronger than you think, braver than you feel, and more loved than you know."
                </p>
                <div className="text-center mt-4 text-2xl">🪷</div>
              </CardContent>
            </Card>

            {/* Emergency Support */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-700">Emergency Support 🚨</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-600 text-sm mb-4">
                  If you're in crisis, please reach out immediately:
                </p>
                <Button variant="destructive" className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Crisis Hotline
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}