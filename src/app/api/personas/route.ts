import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { PersonaService } from '@/lib/persona-service';
import { IPersona } from '@/lib/models/persona';

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get all personas for the user
    const personas = await PersonaService.getAllPersonasForUser(userId);

    return NextResponse.json({
      success: true,
      personas: personas.map((persona: IPersona) => ({
        id: persona._id,
        userId: persona.userId,
        name: persona.name,
        phoneNumber: persona.phoneNumber,
        coreTraits: persona.coreTraits,
        therapeuticHistory: persona.therapeuticHistory,
        createdAt: persona.createdAt,
        updatedAt: persona.updatedAt
      }))
    });

  } catch (error) {
    console.error('Personas GET API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch personas' },
      { status: 500 }
    );
  }
}