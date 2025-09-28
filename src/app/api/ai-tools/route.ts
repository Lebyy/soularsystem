import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { PersonaService } from '@/lib/persona-service';

// Define available AI tools
const AI_TOOLS = {
  get_persona_data: {
    name: 'get_persona_data',
    description: 'Retrieve comprehensive persona data for a user',
    parameters: {
      type: 'object',
      properties: {
        phoneNumber: {
          type: 'string',
          description: 'Phone number of the persona to retrieve'
        }
      },
      required: ['phoneNumber']
    }
  },
  add_life_event: {
    name: 'add_life_event',
    description: 'Add a new life event to a persona',
    parameters: {
      type: 'object',
      properties: {
        personaId: {
          type: 'string',
          description: 'ID of the persona to update'
        },
        eventType: {
          type: 'string',
          enum: ['relationship', 'career', 'health', 'family', 'spiritual', 'financial', 'other'],
          description: 'Type of life event'
        },
        description: {
          type: 'string',
          description: 'Description of the life event'
        },
        impact: {
          type: 'string',
          enum: ['positive', 'negative', 'neutral'],
          description: 'Impact of the event'
        }
      },
      required: ['personaId', 'eventType', 'description', 'impact']
    }
  },
  get_call_history: {
    name: 'get_call_history',
    description: 'Retrieve call history for a user',
    parameters: {
      type: 'object',
      properties: {
        limit: {
          type: 'number',
          description: 'Number of calls to retrieve (default: 10)'
        }
      }
    }
  },
  update_persona_insights: {
    name: 'update_persona_insights',
    description: 'Update persona with insights from a therapeutic call',
    parameters: {
      type: 'object',
      properties: {
        callId: {
          type: 'string',
          description: 'ID of the call session'
        },
        insights: {
          type: 'object',
          properties: {
            keyTopics: {
              type: 'array',
              items: { type: 'string' },
              description: 'Key topics discussed'
            },
            breakthroughs: {
              type: 'array',
              items: { type: 'string' },
              description: 'Emotional breakthroughs achieved'
            },
            newConcerns: {
              type: 'array',
              items: { type: 'string' },
              description: 'New concerns identified'
            },
            copingStrategies: {
              type: 'array',
              items: { type: 'string' },
              description: 'Coping strategies discussed'
            },
            emotionalState: {
              type: 'string',
              enum: ['calm', 'anxious', 'excited', 'depressed', 'balanced', 'unknown'],
              description: 'Current emotional state'
            }
          },
          required: ['keyTopics', 'breakthroughs', 'newConcerns', 'copingStrategies']
        }
      },
      required: ['callId', 'insights']
    }
  }
};

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Return available AI tools
    return NextResponse.json({
      success: true,
      tools: Object.values(AI_TOOLS)
    });

  } catch (error) {
    console.error('AI Tools GET API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch AI tools' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { tool_name, parameters } = await request.json();

    if (!tool_name || !AI_TOOLS[tool_name as keyof typeof AI_TOOLS]) {
      return NextResponse.json({ error: 'Invalid tool name' }, { status: 400 });
    }

    let result;

    switch (tool_name) {
      case 'get_persona_data':
        const { phoneNumber } = parameters;
        if (!phoneNumber) {
          return NextResponse.json({ error: 'Phone number is required' }, { status: 400 });
        }
        
        const persona = await PersonaService.getOrCreatePersona(userId, phoneNumber);
        result = {
          id: persona._id,
          name: persona.name,
          phoneNumber: persona.phoneNumber,
          coreTraits: persona.coreTraits,
          therapeuticHistory: persona.therapeuticHistory,
          lifeEvents: persona.lifeEvents,
          conversationContext: persona.conversationContext
        };
        break;

      case 'add_life_event':
        const { personaId, eventType, description, impact } = parameters;
        if (!personaId || !eventType || !description || !impact) {
          return NextResponse.json({ 
            error: 'All life event parameters are required' 
          }, { status: 400 });
        }
        
        await PersonaService.addLifeEvent(personaId, eventType, description, impact);
        result = { message: 'Life event added successfully' };
        break;

      case 'get_call_history':
        const { limit = 10 } = parameters;
        const callHistory = await PersonaService.getCallHistory(userId, limit);
        result = { callHistory };
        break;

      case 'update_persona_insights':
        const { callId, insights } = parameters;
        if (!callId || !insights) {
          return NextResponse.json({ 
            error: 'Call ID and insights are required' 
          }, { status: 400 });
        }
        
        await PersonaService.updatePersonaFromCall(callId, insights);
        result = { message: 'Persona insights updated successfully' };
        break;

      default:
        return NextResponse.json({ error: 'Tool not implemented' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      tool_name,
      result
    });

  } catch (error) {
    console.error('AI Tools POST API Error:', error);
    return NextResponse.json(
      { error: 'Failed to execute AI tool' },
      { status: 500 }
    );
  }
}