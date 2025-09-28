import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { PersonaService } from '@/lib/persona-service';

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const phoneNumber = searchParams.get('phoneNumber');

    if (!phoneNumber) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 });
    }

    const persona = await PersonaService.getOrCreatePersona(userId, phoneNumber);

    return NextResponse.json({
      success: true,
      persona: {
        id: persona._id,
        userId: persona.userId,
        name: persona.name,
        phoneNumber: persona.phoneNumber,
        coreTraits: persona.coreTraits,
        therapeuticHistory: persona.therapeuticHistory,
        lifeEvents: persona.lifeEvents,
        conversationContext: persona.conversationContext,
        createdAt: persona.createdAt,
        updatedAt: persona.updatedAt
      }
    });

  } catch (error) {
    console.error('Persona GET API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch persona data' },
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

    const { phoneNumber, name } = await request.json();

    if (!phoneNumber) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 });
    }

    const persona = await PersonaService.getOrCreatePersona(userId, phoneNumber, name);

    return NextResponse.json({
      success: true,
      persona: {
        id: persona._id,
        userId: persona.userId,
        name: persona.name,
        phoneNumber: persona.phoneNumber,
        coreTraits: persona.coreTraits,
        therapeuticHistory: persona.therapeuticHistory,
        lifeEvents: persona.lifeEvents,
        conversationContext: persona.conversationContext,
        createdAt: persona.createdAt,
        updatedAt: persona.updatedAt
      }
    });

  } catch (error) {
    console.error('Persona POST API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create/update persona' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { personaId, updates } = await request.json();

    if (!personaId) {
      return NextResponse.json({ error: 'Persona ID is required' }, { status: 400 });
    }

    // Update persona with new data
    const updatedPersona = await PersonaService.updatePersonaFromCall(personaId, updates);

    return NextResponse.json({
      success: true,
      message: 'Persona updated successfully'
    });

  } catch (error) {
    console.error('Persona PUT API Error:', error);
    return NextResponse.json(
      { error: 'Failed to update persona' },
      { status: 500 }
    );
  }
}