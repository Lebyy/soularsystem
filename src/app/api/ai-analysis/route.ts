import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { OpenAIService } from '@/lib/openai-service';
import { PersonaService } from '@/lib/persona-service';

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { analysisType, callSessionId, personaId, phoneNumber } = body;

    switch (analysisType) {
      case 'call_session_analysis': {
        if (!callSessionId) {
          return NextResponse.json({ error: 'Call session ID required' }, { status: 400 });
        }

        // Get call session data
        const callHistory = await PersonaService.getCallHistory(userId);
        const callSession = callHistory.find(call => call.callId === callSessionId);
        
        if (!callSession) {
          return NextResponse.json({ error: 'Call session not found' }, { status: 404 });
        }

        // Get persona data if available
        let personaData = null;
        if (personaId) {
          personaData = await PersonaService.getPersonaById(personaId);
        }

        // Analyze call session
        const analysis = await OpenAIService.analyzeCallSession(callSession, personaData || undefined);
        
        return NextResponse.json({
          success: true,
          analysis,
          callSessionId
        });
      }

      case 'persona_updates': {
        if (!callSessionId || !personaId) {
          return NextResponse.json({ error: 'Call session ID and persona ID required' }, { status: 400 });
        }

        // Get call session and persona data
        const callHistory = await PersonaService.getCallHistory(userId);
        const callSession = callHistory.find(call => call.callId === callSessionId);
        const personaData = await PersonaService.getPersonaById(personaId);

        if (!callSession || !personaData) {
          return NextResponse.json({ error: 'Call session or persona not found' }, { status: 404 });
        }

        // Generate persona update suggestions
        const suggestions = await OpenAIService.generatePersonaUpdates(callSession, personaData);
        
        return NextResponse.json({
          success: true,
          suggestions,
          personaId,
          callSessionId
        });
      }

      case 'pathway_recommendation': {
        if (!personaId) {
          return NextResponse.json({ error: 'Persona ID required' }, { status: 400 });
        }

        // Get persona data and recent call history
        const personaData = await PersonaService.getPersonaById(personaId);
        const callHistory = await PersonaService.getCallHistory(userId);
        const recentCalls = callHistory.slice(0, 5); // Last 5 calls

        if (!personaData) {
          return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
        }

        // Get pathway recommendation
        const recommendation = await OpenAIService.recommendTherapeuticPathway(personaData, recentCalls);
        
        return NextResponse.json({
          success: true,
          recommendation,
          personaId
        });
      }

      case 'conversation_starters': {
        if (!personaId) {
          return NextResponse.json({ error: 'Persona ID required' }, { status: 400 });
        }

        // Get persona data
        const personaData = await PersonaService.getPersonaById(personaId);

        if (!personaData) {
          return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
        }

        // Generate conversation starters
        const starters = await OpenAIService.generateConversationStarters(personaData);
        
        return NextResponse.json({
          success: true,
          conversationStarters: starters,
          personaId
        });
      }

      case 'emotional_patterns': {
        if (!personaId) {
          return NextResponse.json({ error: 'Persona ID required' }, { status: 400 });
        }

        // Get persona data and call history
        const personaData = await PersonaService.getPersonaById(personaId);
        const callHistory = await PersonaService.getCallHistory(userId);

        if (!personaData) {
          return NextResponse.json({ error: 'Persona not found' }, { status: 404 });
        }

        // Analyze emotional patterns
        const patterns = await OpenAIService.analyzeEmotionalPatterns(personaData, callHistory);
        
        return NextResponse.json({
          success: true,
          patterns,
          personaId
        });
      }

      default:
        return NextResponse.json({ error: 'Invalid analysis type' }, { status: 400 });
    }
  } catch (error) {
    console.error('AI Analysis error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Return available analysis types
    return NextResponse.json({
      success: true,
      availableAnalysisTypes: [
        {
          type: 'call_session_analysis',
          description: 'Analyze a specific call session for insights and recommendations',
          requiredParams: ['callSessionId'],
          optionalParams: ['personaId']
        },
        {
          type: 'persona_updates',
          description: 'Generate suggestions for updating persona based on call session',
          requiredParams: ['callSessionId', 'personaId']
        },
        {
          type: 'pathway_recommendation',
          description: 'Recommend therapeutic pathway based on persona and history',
          requiredParams: ['personaId']
        },
        {
          type: 'conversation_starters',
          description: 'Generate conversation starters based on persona data',
          requiredParams: ['personaId']
        },
        {
          type: 'emotional_patterns',
          description: 'Analyze emotional patterns over time',
          requiredParams: ['personaId']
        }
      ]
    });
  } catch (error) {
    console.error('AI Analysis GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}