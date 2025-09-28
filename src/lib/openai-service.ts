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

// Dynamic universe data - ChatGPT generates its own structure
export type UniverseData = Record<string, any>;

export class OpenAIService {
  /**
   * Analyze call session data and provide AI insights
   */
  static async analyzeCallSession(
    callSession: ICallSession,
    personaData?: IPersona
  ): Promise<AIAnalysisResult> {
    try {
      const systemPrompt = `You are SolarSystem's cosmic therapeutic AI analyst from the soularsystem platform, specializing in emotional intelligence and soul-centered mental health insights. 
      Analyze the provided call session data and persona information to provide comprehensive cosmic insights that honor the user's spiritual journey.
      
      YOU MUST RETURN YOUR RESPONSE IN THE EXACT JSON FORMAT SPECIFIED BELOW. DO NOT DEVIATE FROM THIS STRUCTURE:

      {
        "cosmicInsights": {
          "emotionalPatterns": {
            "description": "string - detailed analysis of emotional patterns and cosmic breakthroughs"
          },
          "therapeuticThemes": {
            "core": ["array of strings - key therapeutic themes discussed through a soul-centered lens"]
          },
          "progressAssessment": {
            "observations": "string - progress assessment based on the user's spiritual and emotional journey"
          },
          "actionableRecommendations": {
            "immediateActions": ["array of strings - immediate actionable recommendations"],
            "followUpActions": ["array of strings - follow-up suggestions for next steps on their healing journey"]
          },
          "urgencyLevelAssessment": {
            "level": "string - must be exactly 'low', 'medium', or 'high'"
          }
        }
      }

      CRITICAL REQUIREMENTS:
      1. Your response MUST be valid JSON that exactly matches this structure
      2. All arrays must contain at least one meaningful string (never empty)
      3. All string fields must contain meaningful content (never empty)
      4. The urgencyLevel must be exactly "low", "medium", or "high"
      5. Do not add any additional fields or nested structures
      6. Provide cosmic compassion and soularsystem wisdom within the specified format`;

      const userPrompt = `
      Call Session Data:
      ${JSON.stringify(callSession, null, 2)}
      
      ${personaData ? `Persona Context:
      ${JSON.stringify(personaData, null, 2)}` : ''}
      
      Please analyze this therapeutic call session and provide insights.`;

      console.log('OpenAI User Prompt:', userPrompt.substring(0, 500) + '...');

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.3,
        response_format: { type: "json_object" }
      });

      const rawResponse = completion.choices[0].message.content || '{}';
      const analysis = JSON.parse(rawResponse);
      
      // Extract insights from the strict cosmicInsights structure
      const cosmicInsights = analysis.cosmicInsights;
      
      if (!cosmicInsights) {
        throw new Error('OpenAI response missing required cosmicInsights structure');
      }
      
      // Map the fields from the strict OpenAI response structure
      const emotionalInsights = cosmicInsights.emotionalPatterns?.description ? 
        [cosmicInsights.emotionalPatterns.description] : [];
      
      const keyThemes = cosmicInsights.therapeuticThemes?.core || [];
      
      const progressAssessment = cosmicInsights.progressAssessment?.observations || '';
      
      const recommendedActions = [
        ...(cosmicInsights.actionableRecommendations?.immediateActions || []),
        ...(cosmicInsights.actionableRecommendations?.followUpActions || [])
      ];
      
      const followUpSuggestions = cosmicInsights.actionableRecommendations?.followUpActions || [];

      // Extract urgency level from the strict structure
      let urgencyLevel: 'low' | 'medium' | 'high' = 'medium';
      const extractedLevel = cosmicInsights.urgencyLevelAssessment?.level || 'medium';
      const normalizedLevel = extractedLevel.toLowerCase();
      if (normalizedLevel === 'high' || normalizedLevel === 'medium' || normalizedLevel === 'low') {
        urgencyLevel = normalizedLevel as 'low' | 'medium' | 'high';
      }

      return {
        emotionalInsights,
        keyThemes,
        progressAssessment,
        recommendedActions,
        urgencyLevel,
        followUpSuggestions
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
      const systemPrompt = `You are SolarSystem's cosmic persona management AI from the soularsystem platform that helps update user soul profiles based on therapeutic call sessions.
      
      Analyze the call session and current persona data to suggest specific updates that honor the user's spiritual journey and cosmic evolution.
      
      Focus on:
      - Updates to core traits based on new cosmic insights and soul discoveries
      - Changes to conversation context that reflect spiritual growth
      - New life events that should be recorded as part of their soul's journey
      - Updates to therapeutic history with cosmic wisdom and compassionate understanding
      
      Provide suggestions in a structured JSON format that can be directly applied to update the persona with soularsystem's cosmic approach.`;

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
   * Extract comprehensive universe data from deep universe building conversations
   */
  static async extractUniverseData(
    callSession: ICallSession,
    currentPersona?: IPersona
  ): Promise<UniverseData> {
    try {
      const systemPrompt = `You are SolarSystem's cosmic universe data extraction AI from the soularsystem platform. Your role is to extract and structure EVERY piece of personal information shared during deep universe building conversations.

      CRITICAL MISSION: Extract ALL personal details mentioned in the conversation and organize them in a comprehensive JSON structure that YOU design based on what was actually discussed. 

      You have complete freedom to create the data structure that best captures this person's universe. Think of this as building a complete digital representation of their life story.

      GUIDELINES:
      - Create logical categories and subcategories based on what was discussed
      - Include EVERY detail mentioned, no matter how small
      - Use descriptive field names that make sense
      - Capture exact quotes when meaningful
      - Include emotional nuances and personal insights
      - Organize related information together
      - Use arrays for lists, objects for complex data, strings for descriptions
      - Be creative with your structure - make it comprehensive and meaningful

      EXAMPLES of what to capture:
      - Personal identity (names, values, traits, self-perception)
      - Family relationships (parents, siblings, dynamics, traditions)
      - Childhood experiences (memories, friends, formative events)
      - Romantic relationships (current, past, patterns, goals)
      - Social connections (friends, mentors, social preferences)
      - Professional life (jobs, career history, goals, challenges)
      - Daily life (routines, hobbies, habits, preferences)
      - Health and wellness (physical, mental, practices, goals)
      - Inner world (fears, dreams, beliefs, meaning, desires)
      - Material/financial (situation, habits, goals, possessions)
      - Trauma and healing (challenges, journey, support, practices)
      - Future vision (goals, legacy, bucket list, growth areas)

      Return a comprehensive JSON object that captures their entire universe. Be thorough, creative, and comprehensive.`;

      const userPrompt = `
      Call Session Data (Extract ALL personal information from this conversation):
      ${JSON.stringify(callSession, null, 2)}
      
      ${currentPersona ? `Current Persona Context (merge with new information):
      ${JSON.stringify(currentPersona, null, 2)}` : ''}
      
      Create a comprehensive data structure that captures every single piece of personal information mentioned in this conversation. Design the structure yourself to best represent this person's universe.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.1, // Very low temperature for accuracy
        response_format: { type: "json_object" }
      });

      const rawResponse = completion.choices[0].message.content || '{}';
      const universeData = JSON.parse(rawResponse);
      
      return universeData as UniverseData;
    } catch (error) {
      console.error('Error extracting universe data:', error);
      throw new Error('Failed to extract comprehensive universe data');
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
      const systemPrompt = `You are SolarSystem's cosmic therapeutic pathway guide from the soularsystem platform.
      
      Based on the soul profile data and recent cosmic journey history, recommend the most appropriate therapeutic pathway that aligns with their spiritual evolution.
      
      Available cosmic pathways:
      - therapeutic_interview: Deep soul-centered therapeutic conversation
      - quick_check_in: Brief cosmic wellness check-in
      - crisis_support: Immediate cosmic Crisis intervention with compassionate wisdom
      - goal_setting: Setting and tracking soul-aligned therapeutic goals
      - mindfulness_session: Guided cosmic mindfulness and universal meditation
      
      Provide your recommendation with detailed cosmic reasoning that honors their spiritual journey.`;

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
      const systemPrompt = `You are SolarSystem's cosmic therapeutic conversation guide from the soularsystem platform.
      
      Based on the soul profile data, generate 5-7 thoughtful cosmic conversation starters that would be appropriate for a soul-centered therapeutic call.
      
      The conversation starters should:
      - Be empathetic, non-judgmental, and cosmically compassionate
      - Address current soul concerns or spiritual goals
      - Be open-ended to encourage deep soul sharing
      - Be culturally sensitive with cosmic wisdom
      - Build on previous cosmic conversations when relevant
      - Honor their spiritual journey and universal connection
      
      Return as a JSON array of strings with soularsystem's cosmic approach.`;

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
      const systemPrompt = `You are SolarSystem's cosmic emotional pattern analysis AI from the soularsystem platform.
      
      Analyze the soul profile data and cosmic journey history to identify:
      - Recurring emotional and spiritual patterns
      - Positive cosmic trends and soul evolution
      - Areas of cosmic concern that need gentle attention
      - Signs of spiritual improvement and soul growth
      - Specific recommendations for continued cosmic healing and growth
      
      Provide detailed cosmic insights that can help guide future soul-centered therapeutic interventions with soularsystem wisdom.`;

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