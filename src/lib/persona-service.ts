import connectDB from './mongodb';
import Persona, { IPersona } from './models/persona';
import CallSession, { ICallSession } from './models/call-session';
import { OpenAIService } from './openai-service';

export class PersonaService {
  /**
   * Get or create a persona for a user
   */
  static async getOrCreatePersona(userId: string, phoneNumber: string, name?: string): Promise<IPersona> {
    await connectDB();
    
    let persona = await Persona.findOne({ 
      $or: [
        { userId },
        { phoneNumber }
      ]
    });
    
    if (!persona) {
      persona = new Persona({
        userId,
        name: name || 'SoularSystem User',
        phoneNumber,
        coreTraits: {
          emotionalState: 'unknown',
          communicationStyle: 'unknown',
          primaryConcerns: [],
          copingMechanisms: [],
          triggers: [],
          strengths: []
        },
        therapeuticHistory: {
          totalCalls: 0,
          preferredPathwayType: 'mixed',
          progressNotes: [],
          breakthroughs: [],
          recurringThemes: []
        },
        lifeEvents: [],
        conversationContext: {
          lastTopics: [],
          currentGoals: [],
          preferredApproach: '',
          energyLevel: 'medium',
          needsUrgentSupport: false
        }
      });
      
      await persona.save();
    }
    
    return persona;
  }
  
  /**
   * Update persona with new life events
   */
  static async addLifeEvent(
    personaId: string, 
    eventType: 'relationship' | 'career' | 'health' | 'family' | 'spiritual' | 'financial' | 'other',
    description: string,
    impact: 'positive' | 'negative' | 'neutral'
  ): Promise<IPersona | null> {
    await connectDB();
    
    const persona = await Persona.findByIdAndUpdate(
      personaId,
      {
        $push: {
          lifeEvents: {
            eventType,
            description,
            impact,
            date: new Date(),
            processed: false
          }
        }
      },
      { new: true }
    );
    
    return persona;
  }
  
  /**
   * Get persona context for therapeutic calls
   */
  static async getPersonaContext(userId: string, phoneNumber: string): Promise<string> {
    await connectDB();
    
    const persona = await this.getOrCreatePersona(userId, phoneNumber);
    
    // Get recent unprocessed life events
    const recentEvents = persona.lifeEvents
      .filter(event => !event.processed)
      .slice(-3)
      .map(event => `${event.eventType}: ${event.description} (${event.impact} impact)`)
      .join('; ');
    
    // Get recent call history
    const recentCalls = await CallSession.find({ personaId: persona._id })
      .sort({ createdAt: -1 })
      .limit(2);
    
    const callHistory = recentCalls
      .map(call => `Last session: ${call.callDetails.pathwayType} pathway, discussed: ${call.postCallInsights.keyTopicsDiscussed.join(', ')}`)
      .join('; ');
    
    // Build context string
    let context = `User Profile: ${persona.name}\\n`;
    
    if (persona.coreTraits.emotionalState !== 'unknown') {
      context += `Current emotional state: ${persona.coreTraits.emotionalState}\\n`;
    }
    
    if (persona.coreTraits.primaryConcerns.length > 0) {
      context += `Primary concerns: ${persona.coreTraits.primaryConcerns.join(', ')}\\n`;
    }
    
    if (persona.coreTraits.copingMechanisms.length > 0) {
      context += `Known coping mechanisms: ${persona.coreTraits.copingMechanisms.join(', ')}\\n`;
    }
    
    if (persona.coreTraits.triggers.length > 0) {
      context += `Known triggers: ${persona.coreTraits.triggers.join(', ')}\\n`;
    }
    
    if (persona.coreTraits.strengths.length > 0) {
      context += `Personal strengths: ${persona.coreTraits.strengths.join(', ')}\\n`;
    }
    
    if (recentEvents) {
      context += `Recent life events: ${recentEvents}\\n`;
    }
    
    if (callHistory) {
      context += `Previous sessions: ${callHistory}\\n`;
    }
    
    if (persona.conversationContext.currentGoals.length > 0) {
      context += `Current therapeutic goals: ${persona.conversationContext.currentGoals.join(', ')}\\n`;
    }
    
    if (persona.conversationContext.needsUrgentSupport) {
      context += `⚠️ This user has indicated they need urgent support\\n`;
    }
    
    context += `Total therapeutic sessions: ${persona.therapeuticHistory.totalCalls}\\n`;
    context += `Preferred communication style: ${persona.coreTraits.communicationStyle}\\n`;
    context += `Current energy level: ${persona.conversationContext.energyLevel}`;
    
    return context;
  }
  
  /**
   * Create a call session record
   */
  static async createCallSession(
    callId: string,
    userId: string,
    phoneNumber: string,
    pathwayType: 'full' | 'quick' | 'universe',
    personaContext: string
  ): Promise<ICallSession> {
    await connectDB();
    
    const persona = await this.getOrCreatePersona(userId, phoneNumber);
    
    // Extract recent life events for pre-call context
    const recentLifeEvents = persona.lifeEvents
      .filter(event => !event.processed)
      .slice(-3)
      .map(event => event.description);
    
    const callSession = new CallSession({
      callId,
      userId,
      personaId: persona._id,
      callDetails: {
        phoneNumber,
        pathwayType,
        status: 'initiated',
        startTime: new Date()
      },
      preCallContext: {
        recentLifeEvents,
        currentEmotionalState: persona.coreTraits.emotionalState,
        specificConcerns: persona.coreTraits.primaryConcerns,
        goalForSession: persona.conversationContext.currentGoals.join(', ')
      }
    });
    
    await callSession.save();
    
    // Update persona call count
    await Persona.findByIdAndUpdate(persona._id, {
      $inc: { 'therapeuticHistory.totalCalls': 1 },
      $set: { 'therapeuticHistory.lastCallDate': new Date() }
    });
    
    return callSession;
  }
  
  /**
   * Update call session status
   */
  static async updateCallStatus(
    callId: string, 
    status: 'in_progress' | 'completed' | 'failed' | 'cancelled',
    duration?: number
  ): Promise<ICallSession | null> {
    await connectDB();
    
    const updateData: any = {
      'callDetails.status': status
    };
    
    if (status === 'completed' || status === 'failed' || status === 'cancelled') {
      updateData['callDetails.endTime'] = new Date();
    }
    
    if (duration) {
      updateData['callDetails.duration'] = duration;
    }
    
    const callSession = await CallSession.findOneAndUpdate(
      { callId },
      updateData,
      { new: true }
    );
    
    return callSession;
  }

  /**
   * Update call session with detailed results
   */
  static async updateCallWithResults(
    callId: string,
    blandStatus: string,
    results: {
      duration?: number;
      recordingUrl?: string;
      summary?: string;
      transcript?: string;
    }
  ): Promise<ICallSession | null> {
    await connectDB();
    
    // Map Bland AI status to our status
    let status: 'in_progress' | 'completed' | 'failed' | 'cancelled';
    switch (blandStatus.toLowerCase()) {
      case 'completed':
      case 'ended':
        status = 'completed';
        break;
      case 'failed':
      case 'error':
        status = 'failed';
        break;
      case 'cancelled':
        status = 'cancelled';
        break;
      default:
        status = 'in_progress';
    }
    
    const updateData: any = {
      'callDetails.status': status
    };
    
    if (status === 'completed' || status === 'failed' || status === 'cancelled') {
      updateData['callDetails.endTime'] = new Date();
    }
    
    if (results.duration) {
      updateData['callDetails.duration'] = results.duration;
    }
    
    if (results.recordingUrl) {
      updateData['callDetails.recordingUrl'] = results.recordingUrl;
    }
    
    if (results.summary) {
      updateData['postCallInsights.summary'] = results.summary;
    }
    
    if (results.transcript) {
      updateData['postCallInsights.transcript'] = results.transcript;
    }
    
    const callSession = await CallSession.findOneAndUpdate(
      { callId },
      updateData,
      { new: true }
    );
    
    return callSession;
  }
  
  /**
   * Get user's call history
   */
  static async getCallHistory(userId: string, limit: number = 10): Promise<ICallSession[]> {
    await connectDB();
    
    const callHistory = await CallSession.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('personaId');
    
    return callHistory;
  }
  
  /**
   * Update persona based on call insights (to be called after call completion)
   */
  static async updatePersonaFromCall(
    callId: string,
    insights: {
      keyTopics: string[];
      breakthroughs: string[];
      newConcerns: string[];
      copingStrategies: string[];
      emotionalState?: string;
    }
  ): Promise<void> {
    await connectDB();
    
    const callSession = await CallSession.findOne({ callId }).populate('personaId');
    if (!callSession) return;
    
    const persona = callSession.personaId as IPersona;
    
    // Update persona with new insights
    const updateData: any = {
      $addToSet: {
        'therapeuticHistory.progressNotes': { $each: insights.keyTopics },
        'therapeuticHistory.breakthroughs': { $each: insights.breakthroughs },
        'coreTraits.primaryConcerns': { $each: insights.newConcerns },
        'coreTraits.copingMechanisms': { $each: insights.copingStrategies },
        'conversationContext.lastTopics': { $each: insights.keyTopics }
      }
    };
    
    if (insights.emotionalState) {
      updateData['coreTraits.emotionalState'] = typeof insights.emotionalState === 'string' 
        ? insights.emotionalState 
        : JSON.stringify(insights.emotionalState);
    }
    
    await Persona.findByIdAndUpdate(persona._id, updateData);
    
    // Mark recent life events as processed
    await Persona.findByIdAndUpdate(persona._id, {
      $set: { 'lifeEvents.$[elem].processed': true }
    }, {
      arrayFilters: [{ 'elem.processed': false }]
    });
  }

  /**
   * Get full persona object by userId and phoneNumber
   */
  static async getPersona(userId: string, phoneNumber?: string): Promise<IPersona | null> {
    await connectDB();
    
    const query = phoneNumber 
      ? { $or: [{ userId }, { phoneNumber }] }
      : { userId };
    
    const persona = await Persona.findOne(query);
    return persona;
  }

  /**
   * Get full persona object by personaId
   */
  static async getPersonaById(personaId: string): Promise<IPersona | null> {
    await connectDB();
    
    const persona = await Persona.findById(personaId);
    return persona;
  }

  /**
   * Get all personas for a user
   */
  static async getAllPersonasForUser(userId: string): Promise<IPersona[]> {
    await connectDB();
    
    const personas = await Persona.find({ userId });
    return personas;
  }

  /**
   * Get call session by call ID
   */
  static async getCallSessionByCallId(callId: string): Promise<ICallSession | null> {
    await connectDB();
    
    const callSession = await CallSession.findOne({ callId }).populate('personaId');
    return callSession;
  }

  /**
   * Process universe building call and extract comprehensive personal data
   */
  static async processUniverseBuildingCall(callId: string): Promise<void> {
    await connectDB();
    
    try {
      // Get the call session
      const callSession = await CallSession.findOne({ callId }).populate('personaId');
      if (!callSession) {
        throw new Error('Call session not found');
      }

      const persona = callSession.personaId as IPersona;
      
      // Extract comprehensive universe data using AI (now dynamic structure)
      const universeData = await OpenAIService.extractUniverseData(callSession, persona);
      
      // Store the complete dynamic universe data
      const updateData: any = {
        $set: {
          universeData: universeData, // Store the entire dynamic object
          updatedAt: new Date()
        }
      };

      // Try to extract some basic info if it exists in common formats
      // This is flexible and won't break if the structure is different
      const extractBasicInfo = (data: any) => {
        const updates: any = {};
        
        // Try to find name in various possible locations
        if (data.name) updates.name = data.name;
        else if (data.personalIdentity?.fullName) updates.name = data.personalIdentity.fullName;
        else if (data.personalIdentity?.name) updates.name = data.personalIdentity.name;
        else if (data.identity?.name) updates.name = data.identity.name;
        else if (data.personal?.name) updates.name = data.personal.name;
        
        return updates;
      };

      // Apply basic info extraction
      const basicInfo = extractBasicInfo(universeData);
      Object.assign(updateData.$set, basicInfo);

      // Update the persona with the dynamic universe data
      await Persona.findByIdAndUpdate(persona._id, updateData, { new: true });

      // Update call session status
      await CallSession.findOneAndUpdate(
        { callId },
        { 
          $set: { 
            status: 'completed',
            universeDataExtracted: true,
            updatedAt: new Date()
          }
        }
      );

      console.log(`Universe building call processed successfully for call ${callId}`);
      
    } catch (error) {
      console.error('Error processing universe building call:', error);
      
      // Update call session with error status
      await CallSession.findOneAndUpdate(
        { callId },
        { 
          $set: { 
            status: 'failed',
            error: error instanceof Error ? error.message : 'Unknown error',
            updatedAt: new Date()
          }
        }
      );
      
      throw error;
    }
  }

  /**
   * Update call session with post-call insights
   */
  static async updateCallSessionInsights(
    callId: string,
    insights: {
      keyTopicsDiscussed: string[];
      emotionalBreakthroughs: string[];
      copingStrategiesShared: string[];
      followUpNeeded: boolean;
      urgentConcerns: string[];
      progressMade: string[];
      recommendedNextSteps: string[];
    }
  ): Promise<ICallSession | null> {
    await connectDB();
    
    const updateData = {
      'postCallInsights.keyTopicsDiscussed': insights.keyTopicsDiscussed,
      'postCallInsights.emotionalBreakthroughs': insights.emotionalBreakthroughs,
      'postCallInsights.copingStrategiesShared': insights.copingStrategiesShared,
      'postCallInsights.followUpNeeded': insights.followUpNeeded,
      'postCallInsights.urgentConcerns': insights.urgentConcerns,
      'postCallInsights.progressMade': insights.progressMade,
      'postCallInsights.recommendedNextSteps': insights.recommendedNextSteps,
      updatedAt: new Date()
    };

    const callSession = await CallSession.findOneAndUpdate(
      { callId },
      updateData,
      { new: true }
    );

    return callSession;
  }
}

export default PersonaService;