import connectDB from './mongodb';
import Persona, { IPersona } from './models/persona';
import CallSession, { ICallSession } from './models/call-session';

export interface PersonaInsights {
  emotionalResonance: number;
  cosmicEnergy: 'Low' | 'Medium' | 'High';
  auraStability: 'Unstable' | 'Stable' | 'Very Stable';
  soulHarmony: number;
}

export interface TherapeuticGoal {
  name: string;
  description: string;
  progress: number;
  color: string;
}

export interface UserInsights {
  cosmicMetrics: PersonaInsights;
  therapeuticGoals: TherapeuticGoal[];
  totalCalls: number;
  lastCallDate?: string;
  overallProgress: number;
}

export async function calculateUserInsights(userId: string): Promise<UserInsights> {
  await connectDB();
  
  // Get all personas for the user
  const personas = await Persona.find({ userId }).lean();
  
  // Get recent call sessions for the user's personas
  const phoneNumbers = personas.map((p: any) => p.phoneNumber);
  const callSessions = await CallSession.find({ 
      'callDetails.phoneNumber': { $in: phoneNumbers },
      'callDetails.status': 'completed'
    })
    .sort({ 'callDetails.startTime': -1 })
    .limit(20)
    .lean();

  // Calculate cosmic metrics
  const cosmicMetrics = calculateCosmicMetrics(personas, callSessions);
  
  // Calculate therapeutic goals
  const therapeuticGoals = calculateTherapeuticGoals(personas, callSessions);
  
  // Calculate overall stats
  const totalCalls = callSessions.length;
  const lastCallDate = callSessions.length > 0 ? callSessions[0].callDetails.startTime : undefined;
  const overallProgress = calculateOverallProgress(personas, callSessions);

  return {
    cosmicMetrics,
    therapeuticGoals,
    totalCalls,
    lastCallDate,
    overallProgress
  };
}

function calculateCosmicMetrics(personas: any[], callSessions: any[]): PersonaInsights {
  if (personas.length === 0) {
    return {
      emotionalResonance: 0,
      cosmicEnergy: 'Low',
      auraStability: 'Unstable',
      soulHarmony: 0
    };
  }

  // Calculate emotional resonance based on emotional states and breakthroughs
  let emotionalResonance = 0;
  let positiveStates = 0;
  
  personas.forEach(persona => {
    const emotionalState = persona.coreTraits?.emotionalState?.toLowerCase() || '';
    if (['calm', 'balanced', 'excited', 'happy'].includes(emotionalState)) {
      positiveStates++;
    }
  });
  
  // Factor in emotional breakthroughs from recent calls
  const recentBreakthroughs = callSessions
    .slice(0, 5)
    .reduce((total, session) => total + (session.postCallInsights?.emotionalBreakthroughs?.length || 0), 0);
  
  emotionalResonance = Math.min(100, (positiveStates / personas.length) * 70 + recentBreakthroughs * 5);

  // Calculate cosmic energy based on call frequency and progress
  const recentCallsCount = callSessions.filter(session => {
    const callDate = new Date(session.callDetails.startTime);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return callDate > weekAgo;
  }).length;
  
  let cosmicEnergy: 'Low' | 'Medium' | 'High' = 'Low';
  if (recentCallsCount >= 3) cosmicEnergy = 'High';
  else if (recentCallsCount >= 1) cosmicEnergy = 'Medium';

  // Calculate aura stability based on consistency and coping mechanisms
  const avgCopingMechanisms = personas.reduce((total, persona) => 
    total + (persona.coreTraits?.copingMechanisms?.length || 0), 0) / personas.length;
  
  let auraStability: 'Unstable' | 'Stable' | 'Very Stable' = 'Unstable';
  if (avgCopingMechanisms >= 4) auraStability = 'Very Stable';
  else if (avgCopingMechanisms >= 2) auraStability = 'Stable';

  // Calculate soul harmony based on strengths vs concerns ratio
  const avgStrengths = personas.reduce((total, persona) => 
    total + (persona.coreTraits?.strengths?.length || 0), 0) / personas.length;
  const avgConcerns = personas.reduce((total, persona) => 
    total + (persona.coreTraits?.primaryConcerns?.length || 0), 0) / personas.length;
  
  const soulHarmony = Math.min(100, Math.max(0, (avgStrengths / Math.max(avgConcerns, 1)) * 50 + 30));

  return {
    emotionalResonance: Math.round(emotionalResonance),
    cosmicEnergy,
    auraStability,
    soulHarmony: Math.round(soulHarmony)
  };
}

function calculateTherapeuticGoals(personas: any[], callSessions: any[]): TherapeuticGoal[] {
  const goals: TherapeuticGoal[] = [];
  
  if (personas.length === 0) {
    return [
      { name: 'Begin Your Journey', description: 'Start your first therapeutic session', progress: 0, color: 'blue' },
      { name: 'Emotional Awareness', description: 'Develop emotional intelligence', progress: 0, color: 'green' },
      { name: 'Self-Discovery', description: 'Explore your inner self', progress: 0, color: 'purple' }
    ];
  }

  // Anxiety Management - based on anxiety-related concerns and coping strategies
  const anxietyRelatedConcerns = personas.reduce((total, persona) => {
    const concerns = persona.coreTraits?.primaryConcerns || [];
    return total + concerns.filter((c: string) => 
      c.toLowerCase().includes('anxiety') || c.toLowerCase().includes('stress') || c.toLowerCase().includes('worry')
    ).length;
  }, 0);
  
  const anxietyProgress = Math.max(20, 100 - (anxietyRelatedConcerns * 15));
  goals.push({
    name: 'Anxiety Management',
    description: 'Daily breathing exercises and mindfulness',
    progress: Math.min(100, anxietyProgress),
    color: 'green'
  });

  // Self-Love Practice - based on self-esteem related goals and breakthroughs
  const selfLoveBreakthroughs = callSessions.reduce((total, session) => {
    const breakthroughs = session.postCallInsights?.emotionalBreakthroughs || [];
    return total + breakthroughs.filter((b: string) => 
      b.toLowerCase().includes('self') || b.toLowerCase().includes('confidence') || b.toLowerCase().includes('worth')
    ).length;
  }, 0);
  
  goals.push({
    name: 'Self-Love Practice',
    description: 'Positive affirmations and self-acceptance',
    progress: Math.min(100, 40 + selfLoveBreakthroughs * 10),
    color: 'blue'
  });

  // Spiritual Connection - based on spiritual/mindfulness related activities
  const spiritualGoals = personas.reduce((total, persona) => {
    const goals = persona.conversationContext?.currentGoals || [];
    return total + goals.filter((g: string) => 
      g.toLowerCase().includes('spiritual') || g.toLowerCase().includes('meditation') || g.toLowerCase().includes('mindful')
    ).length;
  }, 0);
  
  goals.push({
    name: 'Spiritual Connection',
    description: 'Meditation & mindfulness practice',
    progress: Math.min(100, 60 + spiritualGoals * 15),
    color: 'purple'
  });

  // Emotional Intelligence - based on emotional breakthroughs and communication style
  const emotionalBreakthroughs = callSessions.reduce((total, session) => 
    total + (session.postCallInsights?.emotionalBreakthroughs?.length || 0), 0);
  
  goals.push({
    name: 'Emotional Intelligence',
    description: 'Understanding & processing feelings',
    progress: Math.min(100, 50 + emotionalBreakthroughs * 8),
    color: 'indigo'
  });

  // Stress Resilience - based on coping mechanisms and triggers
  const avgCopingMechanisms = personas.reduce((total, persona) => 
    total + (persona.coreTraits?.copingMechanisms?.length || 0), 0) / personas.length;
  const avgTriggers = personas.reduce((total, persona) => 
    total + (persona.coreTraits?.triggers?.length || 0), 0) / personas.length;
  
  const resilienceScore = (avgCopingMechanisms / Math.max(avgTriggers, 1)) * 40 + 30;
  goals.push({
    name: 'Stress Resilience',
    description: 'Coping with life challenges',
    progress: Math.min(100, Math.round(resilienceScore)),
    color: 'teal'
  });

  // Creative Expression - based on creative coping mechanisms and progress
  const creativeProgress = personas.reduce((total, persona) => {
    const mechanisms = persona.coreTraits?.copingMechanisms || [];
    const creativeCount = mechanisms.filter((m: string) => 
      m.toLowerCase().includes('creative') || m.toLowerCase().includes('art') || m.toLowerCase().includes('music')
    ).length;
    return total + creativeCount;
  }, 0);
  
  goals.push({
    name: 'Creative Expression',
    description: 'Artistic & creative outlets',
    progress: Math.min(100, 70 + creativeProgress * 10),
    color: 'pink'
  });

  return goals;
}

function calculateOverallProgress(personas: any[], callSessions: any[]): number {
  if (personas.length === 0) return 0;
  
  const totalBreakthroughs = callSessions.reduce((total, session) => 
    total + (session.postCallInsights?.emotionalBreakthroughs?.length || 0), 0);
  
  const avgStrengths = personas.reduce((total, persona) => 
    total + (persona.coreTraits?.strengths?.length || 0), 0) / personas.length;
  
  const callFrequencyScore = Math.min(30, callSessions.length * 2);
  const breakthroughScore = Math.min(40, totalBreakthroughs * 5);
  const strengthScore = Math.min(30, avgStrengths * 6);
  
  return Math.round(callFrequencyScore + breakthroughScore + strengthScore);
}