'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from 'react-hot-toast';
import { 
  User, 
  Phone, 
  Calendar, 
  Heart, 
  Brain, 
  TrendingUp, 
  MessageCircle,
  Plus,
  Save,
  RefreshCw,
  Star,
  Sparkles,
  Zap
} from 'lucide-react';

interface PersonaData {
  id: string;
  userId: string;
  name: string;
  phoneNumber: string;
  coreTraits: {
    emotionalState: string;
    communicationStyle: string;
    primaryConcerns: string[];
    copingMechanisms: string[];
    triggers: string[];
    strengths: string[];
  };
  therapeuticHistory: {
    totalCalls: number;
    lastCallDate?: string;
    preferredPathwayType: string;
    progressNotes: string[];
    breakthroughs: string[];
    recurringThemes: string[];
  };
  lifeEvents: Array<{
    eventType: string;
    description: string;
    impact: string;
    date: string;
    processed: boolean;
  }>;
  conversationContext: {
    lastTopics: string[];
    currentGoals: string[];
    preferredApproach: string;
    energyLevel: string;
    needsUrgentSupport: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

interface CallSession {
  id: string;
  callId: string;
  callDetails: {
    phoneNumber: string;
    pathwayType: string;
    duration?: number;
    status: string;
    startTime: string;
    endTime?: string;
  };
  postCallInsights: {
    keyTopicsDiscussed: string[];
    emotionalBreakthroughs: string[];
    copingStrategiesShared: string[];
    followUpNeeded: boolean;
    urgentConcerns: string[];
    progressMade: string[];
    recommendedNextSteps: string[];
  };
}

export default function PersonaDataManager() {
  const [personaData, setPersonaData] = useState<PersonaData | null>(null);
  const [callHistory, setCallHistory] = useState<CallSession[]>([]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [newLifeEvent, setNewLifeEvent] = useState({
    eventType: '',
    description: '',
    impact: ''
  });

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

  const fetchPersonaData = async (): Promise<void> => {
    if (!phoneNumber.trim()) {
      toast.error('Please enter a phone number to search for persona data');
      return;
    }
    
    // Basic phone number validation - extract digits for validation
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      toast.error('Please enter a valid phone number with at least 10 digits');
      return;
    }
    
    setLoading(true);
    try {
      // Send only digits to the API
      const cleanPhoneNumber = phoneNumber.replace(/\D/g, '');
      const response = await fetch(`/api/persona?phoneNumber=${encodeURIComponent(cleanPhoneNumber)}`);
      const data = await response.json();
      
      if (response.ok && data.success) {
        setPersonaData(data.persona);
        toast.success('Persona data loaded successfully! ✨');
      } else {
        toast.error(data.error || 'Failed to fetch persona data');
        setPersonaData(null);
      }
    } catch (error) {
      console.error('Error fetching persona data:', error);
      toast.error('Network error. Please check your connection and try again.');
      setPersonaData(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchCallHistory = async (): Promise<void> => {
    setLoading(true);
    try {
      const response = await fetch('/api/call-sessions?limit=20');
      const data = await response.json();
      
      if (data.success) {
        setCallHistory(data.callHistory);
      }
    } catch (error) {
      console.error('Error fetching call history:', error);
    } finally {
      setLoading(false);
    }
  };

  const addLifeEvent = async (): Promise<void> => {
    if (!personaData || !newLifeEvent.eventType || !newLifeEvent.description || !newLifeEvent.impact) {
      return;
    }

    try {
      const response = await fetch('/api/ai-tools', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tool_name: 'add_life_event',
          parameters: {
            personaId: personaData.id,
            eventType: newLifeEvent.eventType,
            description: newLifeEvent.description,
            impact: newLifeEvent.impact
          }
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setNewLifeEvent({ eventType: '', description: '', impact: '' });
        fetchPersonaData(); // Refresh data
      }
    } catch (error) {
      console.error('Error adding life event:', error);
    }
  };

  useEffect(() => {
    fetchCallHistory();
  }, []);

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getEmotionalStateColor = (state: string): string => {
    const colors = {
      calm: 'bg-green-100 text-green-800',
      anxious: 'bg-yellow-100 text-yellow-800',
      excited: 'bg-blue-100 text-blue-800',
      depressed: 'bg-red-100 text-red-800',
      balanced: 'bg-purple-100 text-purple-800',
      unknown: 'bg-gray-100 text-gray-800'
    };
    return colors[state as keyof typeof colors] || colors.unknown;
  };

  const getImpactColor = (impact: string): string => {
    const colors = {
      positive: 'bg-green-100 text-green-800',
      negative: 'bg-red-100 text-red-800',
      neutral: 'bg-gray-100 text-gray-800'
    };
    return colors[impact as keyof typeof colors] || colors.neutral;
  };

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Persona Data Manager
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={handlePhoneChange}
                placeholder="(555) 123-4567"
                className="font-mono"
                maxLength={14}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && phoneNumber.trim()) {
                    fetchPersonaData();
                  }
                }}
              />
            </div>
            <Button onClick={fetchPersonaData} disabled={loading || !phoneNumber.trim()}>
              {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : 'Search'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {personaData && (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="traits">Core Traits</TabsTrigger>
            <TabsTrigger value="history">Therapeutic History</TabsTrigger>
            <TabsTrigger value="events">Life Events</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Basic Info</CardTitle>
                  <User className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">{personaData.name}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {personaData.phoneNumber}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Created: {formatDate(personaData.createdAt)}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Emotional State</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <Badge className={getEmotionalStateColor(personaData.coreTraits.emotionalState)}>
                    {personaData.coreTraits.emotionalState}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-2">
                    Energy: {personaData.conversationContext.energyLevel}
                  </p>
                  {personaData.conversationContext.needsUrgentSupport && (
                    <Badge variant="destructive" className="mt-1">Urgent Support Needed</Badge>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Therapeutic Progress</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-2xl font-bold">{personaData.therapeuticHistory.totalCalls}</p>
                    <p className="text-xs text-muted-foreground">Total Calls</p>
                    <p className="text-xs">
                      Preferred: {personaData.therapeuticHistory.preferredPathwayType}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="traits" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Communication & Emotional Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Communication Style</Label>
                    <Badge variant="outline" className="ml-2">
                      {personaData.coreTraits.communicationStyle}
                    </Badge>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Primary Concerns</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {personaData.coreTraits.primaryConcerns.map((concern, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {concern}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Strengths</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {personaData.coreTraits.strengths.map((strength, index) => (
                        <Badge key={index} className="bg-green-100 text-green-800 text-xs">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Coping & Triggers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Coping Mechanisms</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {personaData.coreTraits.copingMechanisms.map((mechanism, index) => (
                        <Badge key={index} className="bg-blue-100 text-blue-800 text-xs">
                          {mechanism}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Triggers</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {personaData.coreTraits.triggers.map((trigger, index) => (
                        <Badge key={index} className="bg-red-100 text-red-800 text-xs">
                          {trigger}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Current Goals</Label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {personaData.conversationContext.currentGoals.map((goal, index) => (
                        <Badge key={index} className="bg-purple-100 text-purple-800 text-xs">
                          {goal}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Progress Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-48">
                    <div className="space-y-2">
                      {personaData.therapeuticHistory.progressNotes.map((note, index) => (
                        <div key={index} className="p-2 bg-gray-50 rounded text-sm">
                          {note}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Breakthroughs & Themes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Breakthroughs</Label>
                    <div className="space-y-1 mt-1">
                      {personaData.therapeuticHistory.breakthroughs.map((breakthrough, index) => (
                        <Badge key={index} className="bg-green-100 text-green-800 text-xs block w-fit">
                          {breakthrough}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Recurring Themes</Label>
                    <div className="space-y-1 mt-1">
                      {personaData.therapeuticHistory.recurringThemes.map((theme, index) => (
                        <Badge key={index} variant="outline" className="text-xs block w-fit">
                          {theme}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Add New Life Event</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="eventType">Event Type</Label>
                    <Select value={newLifeEvent.eventType} onValueChange={(value) => 
                      setNewLifeEvent(prev => ({ ...prev, eventType: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="relationship">Relationship</SelectItem>
                        <SelectItem value="career">Career</SelectItem>
                        <SelectItem value="health">Health</SelectItem>
                        <SelectItem value="family">Family</SelectItem>
                        <SelectItem value="spiritual">Spiritual</SelectItem>
                        <SelectItem value="financial">Financial</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="impact">Impact</Label>
                    <Select value={newLifeEvent.impact} onValueChange={(value) => 
                      setNewLifeEvent(prev => ({ ...prev, impact: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select impact" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="positive">Positive</SelectItem>
                        <SelectItem value="negative">Negative</SelectItem>
                        <SelectItem value="neutral">Neutral</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="md:col-span-1">
                    <Label>&nbsp;</Label>
                    <Button onClick={addLifeEvent} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Event
                    </Button>
                  </div>
                </div>

                <div className="mt-4">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newLifeEvent.description}
                    onChange={(e) => setNewLifeEvent(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe the life event..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Life Events History</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    {personaData.lifeEvents.map((event, index) => (
                      <div key={index} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{event.eventType}</Badge>
                            <Badge className={getImpactColor(event.impact)}>
                              {event.impact}
                            </Badge>
                            {!event.processed && (
                              <Badge variant="secondary">Unprocessed</Badge>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(event.date)}
                          </span>
                        </div>
                        <p className="text-sm">{event.description}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {/* Cosmic Journey History Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Recent Cosmic Journeys
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {callHistory.map((call, index) => (
                <div key={index} className="border rounded-lg p-3 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        {call.callDetails.pathwayType} Constellation
                      </Badge>
                      <Badge className={
                        call.callDetails.status === 'completed' ? 'bg-green-100 text-green-800 flex items-center gap-1' :
                        call.callDetails.status === 'failed' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }>
                        {call.callDetails.status === 'completed' && <Star className="h-3 w-3" />}
                        {call.callDetails.status === 'completed' ? 'Journey Complete' : call.callDetails.status}
                      </Badge>
                      {call.postCallInsights.followUpNeeded && (
                        <Badge variant="destructive" className="flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          Stellar Guidance Needed
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(call.callDetails.startTime)}
                    </span>
                  </div>
                  
                  {call.callDetails.duration && (
                    <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      Cosmic Journey Duration: {Math.floor(call.callDetails.duration / 60)}m {call.callDetails.duration % 60}s
                    </p>
                  )}

                  {call.postCallInsights.keyTopicsDiscussed.length > 0 && (
                    <div className="space-y-1">
                      <Label className="text-xs font-medium flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        Stellar Insights Explored:
                      </Label>
                      <div className="flex flex-wrap gap-1">
                        {call.postCallInsights.keyTopicsDiscussed.slice(0, 3).map((topic, topicIndex) => (
                          <Badge key={topicIndex} variant="secondary" className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            {topic}
                          </Badge>
                        ))}
                        {call.postCallInsights.keyTopicsDiscussed.length > 3 && (
                          <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                            +{call.postCallInsights.keyTopicsDiscussed.length - 3} more constellations
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}