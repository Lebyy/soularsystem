'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Sparkles, Heart, Clock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface CallStatus {
  callId: string;
  status: string;
  pathwayType: 'full' | 'quick';
}

export function PathwayCallInterface() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeCall, setActiveCall] = useState<CallStatus | null>(null);
  const [hasExistingPersonas, setHasExistingPersonas] = useState(false);
  const [isCheckingPersonas, setIsCheckingPersonas] = useState(true);

  useEffect(() => {
    const checkExistingPersonas = async () => {
      try {
        const response = await fetch('/api/personas');
        const data = await response.json();
        
        if (data.success && data.personas && data.personas.length > 0) {
          setHasExistingPersonas(true);
        }
      } catch (error) {
        console.error('Error checking existing personas:', error);
      } finally {
        setIsCheckingPersonas(false);
      }
    };

    checkExistingPersonas();
  }, []);

  // Auto-poll call status when there's an active call
  useEffect(() => {
    if (!activeCall) return;

    const pollInterval = setInterval(() => {
      checkCallStatus();
    }, 30000); // Poll every 30 seconds

    // Also check immediately when activeCall is set
    checkCallStatus();

    return () => clearInterval(pollInterval);
  }, [activeCall]);

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');
    
    // Format as (XXX) XXX-XXXX
    if (digits.length >= 6) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    } else if (digits.length >= 3) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    } else {
      return digits;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  const initiateCall = async (pathwayType: 'full' | 'quick') => {
    if (!phoneNumber.trim()) {
      toast.error('Please enter a phone number');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/pathway-call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: phoneNumber.replace(/\D/g, ''), // Send only digits
          pathwayType,
          userName: userName.trim() || undefined,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setActiveCall({
          callId: data.callId,
          status: data.status,
          pathwayType,
        });
        toast.success(data.message);
      } else {
        toast.error(data.error || 'Failed to initiate call');
      }
    } catch (error) {
      console.error('Call initiation error:', error);
      toast.error('Failed to initiate call. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const checkCallStatus = async () => {
    if (!activeCall) return;

    try {
      const response = await fetch(`/api/pathway-call?callId=${activeCall.callId}`);
      const data = await response.json();

      if (data.success) {
        // Check if call is in a final state
        const finalStates = ['completed', 'failed', 'cancelled', 'ended'];
        const isCallFinished = finalStates.includes(data.status?.toLowerCase());
        
        if (isCallFinished) {
          // Clear the active call state
          setActiveCall(null);
          toast.success(`Call ${data.status}. You can now view insights in your dashboard.`);
        } else {
          // Update the status for ongoing calls
          setActiveCall(prev => prev ? { ...prev, status: data.status } : null);
          toast.success('Call status updated');
        }
      }
    } catch (error) {
      console.error('Status check error:', error);
      toast.error('Failed to check call status');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Cosmic Therapeutic Calls
          </h2>
          <Sparkles className="w-6 h-6 text-purple-400" />
        </div>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Connect with your inner wisdom through AI-guided therapeutic conversations. 
          Choose your cosmic journey below.
        </p>
      </div>

      {/* Phone Number Input */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Phone className="w-5 h-5 text-blue-400" />
            Contact Information
          </CardTitle>
          <CardDescription>
            Enter your phone number to receive your therapeutic call
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={phoneNumber}
              onChange={handlePhoneChange}
              className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
              maxLength={14}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">Your Name (Optional)</Label>
            <Input
              id="name"
              type="text"
              placeholder="How would you like to be addressed?"
              value={userName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserName(e.target.value)}
              className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
            />
          </div>
        </CardContent>
      </Card>

      {/* Pathway Options */}
      <div className={`grid gap-6 ${hasExistingPersonas ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-md mx-auto'}`}>
        {/* Full Therapeutic Interview */}
        <Card className={`bg-gradient-to-br transition-all duration-300 ${
          hasExistingPersonas 
            ? 'from-gray-800/30 to-gray-700/30 border-gray-600/30' 
            : 'from-purple-900/30 to-pink-900/30 border-purple-500/30 hover:border-purple-400/50'
        }`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Heart className={`w-5 h-5 ${hasExistingPersonas ? 'text-gray-400' : 'text-pink-400'}`} />
              Deep Soul Journey
              {hasExistingPersonas && (
                <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full ml-2">
                  Completed
                </span>
              )}
            </CardTitle>
            <CardDescription>
              {hasExistingPersonas 
                ? 'Your initial deep journey has been completed. Use Cosmic Check-In for regular updates.'
                : 'Comprehensive 30-minute therapeutic exploration of your inner landscape'
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Clock className={`w-4 h-4 ${hasExistingPersonas ? 'text-gray-400' : 'text-purple-400'}`} />
                <span>Duration: 20-30 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className={`w-4 h-4 ${hasExistingPersonas ? 'text-gray-400' : 'text-purple-400'}`} />
                <span>Covers: Emotions, relationships, purpose, growth</span>
              </div>
              {hasExistingPersonas && (
                <div className="flex items-center gap-2 text-amber-400">
                  <AlertCircle className="w-4 h-4" />
                  <span>Available only once at the beginning of your journey</span>
                </div>
              )}
            </div>
            <Button
              onClick={() => initiateCall('full')}
              disabled={isLoading || !phoneNumber.trim() || hasExistingPersonas || isCheckingPersonas}
              className={`w-full ${
                hasExistingPersonas 
                  ? 'bg-gray-600 cursor-not-allowed text-gray-400' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
              }`}
            >
              {isCheckingPersonas ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : hasExistingPersonas ? (
                <CheckCircle className="w-4 h-4 mr-2" />
              ) : (
                <Heart className="w-4 h-4 mr-2" />
              )}
              {hasExistingPersonas ? 'Journey Completed' : 'Begin Deep Journey'}
            </Button>
          </CardContent>
        </Card>

        {/* Quick Check-in - Only show if user has existing personas */}
        {hasExistingPersonas && (
          <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 ring-2 ring-cyan-400/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Cosmic Check-In
                <span className="text-xs bg-cyan-600 text-white px-2 py-1 rounded-full ml-2">
                  Recommended
                </span>
              </CardTitle>
              <CardDescription>
                Regular wellness check and persona updates for your ongoing journey
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>Duration: 5-10 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Covers: Current mood, energy, quick insights</span>
                </div>
              </div>
              <Button
                onClick={() => initiateCall('quick')}
                disabled={isLoading || !phoneNumber.trim()}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <Sparkles className="w-4 h-4 mr-2" />
                )}
                Start Check-In
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Active Call Status */}
      {activeCall && (
        <Card className="bg-green-900/20 border-green-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              Call Active
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Call ID:</span>
              <span className="text-white font-mono text-sm">{activeCall.callId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Type:</span>
              <span className="text-white capitalize">
                {activeCall.pathwayType === 'full' ? 'Deep Soul Journey' : 'Cosmic Check-In'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Status:</span>
              <span className="text-green-400 capitalize">{activeCall.status}</span>
            </div>
            <Button
              onClick={checkCallStatus}
              variant="outline"
              size="sm"
              className="w-full border-green-500/30 text-green-400 hover:bg-green-500/10"
            >
              Refresh Status
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <Card className="bg-gray-900/30 border-gray-700/50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
            <div className="space-y-2 text-sm text-gray-300">
              <p className="font-medium text-yellow-400">Important Notes:</p>
              <ul className="space-y-1 list-disc list-inside ml-4">
                <li>Ensure you're in a quiet, private space for your call</li>
                <li>The AI will call you within 1-2 minutes of initiating</li>
                <li>All conversations are confidential and recorded for your insights</li>
                <li>You can end the call at any time by hanging up</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}