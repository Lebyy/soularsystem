import OpenAI from 'openai';
import { IPersona } from './models/persona';
import { ICallSession } from './models/call-session';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AIAnalysisResult {
  emotionalInsights: string[];
  keyThemes: string[];
  progressAssessment: string;
  recommendedActions: string[];
  urgencyLevel: 'low' | 'medium' | 'high';
  followUpSuggestions: string[];
}

export interface PersonaUpdateSuggestions {
  coreTraitsUpdates: Partial<IPersona['coreTraits']>;
  conversationContextUpdates: Partial<IPersona['conversationContext']>;
  newLifeEvents: Array<{
    eventType: string;
    description: string;
    impact: string;
    date: string;
  }>;
  therapeuticHistoryUpdates: {
    progressNotes: string[];
    breakthroughs: string[];
    recurringThemes: string[];
  };
}

export class OpenAIService {
  /**
   * Analyze call session data and provide AI insights
   */
  static async analyzeCallSession(
    callSession: ICallSession,
    personaData?: IPersona
  ): Promise<AIAnalysisResult> {
    try {
      const systemPrompt = `You are an expert therapeutic AI analyst specializing in emotional intelligence and mental health insights. 
      Analyze the provided call session data and persona information to provide comprehensive insights.
      
      Focus on:
      - Emotional patterns and breakthroughs
      - Key therapeutic themes discussed
      - Progress assessment based on conversation
      - Actionable recommendations for follow-up
      - Urgency level assessment
      - Specific suggestions for next steps
      
      Provide your analysis in a structured JSON format.`;

      const userPrompt = `
      Call Session Data:
      ${JSON.stringify(callSession, null, 2)}
      
      ${personaData ? `Persona Context:
      ${JSON.stringify(personaData, null, 2)}` : ''}
      
      Please analyze this therapeutic call session and provide insights.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      const analysis = JSON.parse(completion.choices[0].message.content || '{}');
      
      return {
        emotionalInsights: analysis.emotionalInsights || [],
        keyThemes: analysis.keyThemes || [],
        progressAssessment: analysis.progressAssessment || '',
        recommendedActions: analysis.recommendedActions || [],
        urgencyLevel: analysis.urgencyLevel || 'low',
        followUpSuggestions: analysis.followUpSuggestions || []
      };
    } catch (error) {
      console.error('Error analyzing call session:', error);
      throw new Error('Failed to analyze call session');
    }
  }

  /**
   * Generate persona update suggestions based on call data
   */
  static async generatePersonaUpdates(
    callSession: ICallSession,
    currentPersona: IPersona
  ): Promise<PersonaUpdateSuggestions> {
    try {
      const systemPrompt = `You are an expert persona management AI that helps update user personas based on therapeutic call sessions.
      
      Analyze the call session and current persona data to suggest specific updates that should be made to the persona.
      
      Focus on:
      - Updates to core traits based on new insights
      - Changes to conversation context
      - New life events that should be recorded
      - Updates to therapeutic history
      
      Provide suggestions in a structured JSON format that can be directly applied to update the persona.`;

      const userPrompt = `
      Current Persona:
      ${JSON.stringify(currentPersona, null, 2)}
      
      Recent Call Session:
      ${JSON.stringify(callSession, null, 2)}
      
      Please suggest specific updates to the persona based on this call session.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.2,
        response_format: { type: "json_object" }
      });

      const suggestions = JSON.parse(completion.choices[0].message.content || '{}');
      
      return {
        coreTraitsUpdates: suggestions.coreTraitsUpdates || {},
        conversationContextUpdates: suggestions.conversationContextUpdates || {},
        newLifeEvents: suggestions.newLifeEvents || [],
        therapeuticHistoryUpdates: suggestions.therapeuticHistoryUpdates || {
          progressNotes: [],
          breakthroughs: [],
          recurringThemes: []
        }
      };
    } catch (error) {
      console.error('Error generating persona updates:', error);
      throw new Error('Failed to generate persona updates');
    }
  }

  /**
   * Generate therapeutic pathway recommendations
   */
  static async recommendTherapeuticPathway(
    personaData: IPersona,
    recentCallHistory: ICallSession[]
  ): Promise<{
    recommendedPathway: string;
    reasoning: string;
    customizations: string[];
    expectedOutcomes: string[];
  }> {
    try {
      const systemPrompt = `You are an expert therapeutic pathway recommendation AI.
      
      Based on the persona data and recent call history, recommend the most appropriate therapeutic pathway.
      
      Available pathways:
      - therapeutic_interview: Deep therapeutic conversation
      - quick_check_in: Brief wellness check
      - crisis_support: Immediate crisis intervention
      - goal_setting: Setting and tracking therapeutic goals
      - mindfulness_session: Guided mindfulness and meditation
      
      Provide your recommendation with detailed reasoning.`;

      const userPrompt = `
      Persona Data:
      ${JSON.stringify(personaData, null, 2)}
      
      Recent Call History:
      ${JSON.stringify(recentCallHistory, null, 2)}
      
      Please recommend the most appropriate therapeutic pathway.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      const recommendation = JSON.parse(completion.choices[0].message.content || '{}');
      
      return {
        recommendedPathway: recommendation.recommendedPathway || 'therapeutic_interview',
        reasoning: recommendation.reasoning || '',
        customizations: recommendation.customizations || [],
        expectedOutcomes: recommendation.expectedOutcomes || []
      };
    } catch (error) {
      console.error('Error recommending therapeutic pathway:', error);
      throw new Error('Failed to recommend therapeutic pathway');
    }
  }

  /**
   * Generate conversation starters based on persona data
   */
  static async generateConversationStarters(
    personaData: IPersona
  ): Promise<string[]> {
    try {
      const systemPrompt = `You are an expert therapeutic conversation AI.
      
      Based on the persona data, generate 5-7 thoughtful conversation starters that would be appropriate for a therapeutic call.
      
      The conversation starters should:
      - Be empathetic and non-judgmental
      - Address current concerns or goals
      - Be open-ended to encourage sharing
      - Be culturally sensitive
      - Build on previous conversations when relevant
      
      Return as a JSON array of strings.`;

      const userPrompt = `
      Persona Data:
      ${JSON.stringify(personaData, null, 2)}
      
      Please generate appropriate conversation starters for this person.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.7,
        response_format: { type: "json_object" }
      });

      const result = JSON.parse(completion.choices[0].message.content || '{}');
      return result.conversationStarters || [];
    } catch (error) {
      console.error('Error generating conversation starters:', error);
      throw new Error('Failed to generate conversation starters');
    }
  }

  /**
   * Analyze emotional patterns over time
   */
  static async analyzeEmotionalPatterns(
    personaData: IPersona,
    callHistory: ICallSession[]
  ): Promise<{
    patterns: string[];
    trends: string[];
    concerns: string[];
    improvements: string[];
    recommendations: string[];
  }> {
    try {
      const systemPrompt = `You are an expert emotional pattern analysis AI.
      
      Analyze the persona data and call history to identify:
      - Recurring emotional patterns
      - Positive and negative trends
      - Areas of concern
      - Signs of improvement
      - Specific recommendations for continued growth
      
      Provide detailed insights that can help guide future therapeutic interventions.`;

      const userPrompt = `
      Persona Data:
      ${JSON.stringify(personaData, null, 2)}
      
      Call History:
      ${JSON.stringify(callHistory, null, 2)}
      
      Please analyze emotional patterns and trends.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      const analysis = JSON.parse(completion.choices[0].message.content || '{}');
      
      return {
        patterns: analysis.patterns || [],
        trends: analysis.trends || [],
        concerns: analysis.concerns || [],
        improvements: analysis.improvements || [],
        recommendations: analysis.recommendations || []
      };
    } catch (error) {
      console.error('Error analyzing emotional patterns:', error);
      throw new Error('Failed to analyze emotional patterns');
    }
  }
}