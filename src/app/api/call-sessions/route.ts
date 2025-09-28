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
    const limit = parseInt(searchParams.get('limit') || '10');

    const callHistory = await PersonaService.getCallHistory(userId, limit);

    return NextResponse.json({
      success: true,
      callHistory
    });

  } catch (error) {
    console.error('Call Sessions GET API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch call history' },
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

    const { callId, phoneNumber, pathwayType, personaContext } = await request.json();

    if (!callId || !phoneNumber || !pathwayType) {
      return NextResponse.json({ 
        error: 'Call ID, phone number, and pathway type are required' 
      }, { status: 400 });
    }

    const callSession = await PersonaService.createCallSession(
      callId,
      userId,
      phoneNumber,
      pathwayType,
      personaContext || ''
    );

    return NextResponse.json({
      success: true,
      callSession: {
        id: callSession._id,
        personaId: callSession.personaId,
        callId: callSession.callId,
        pathwayType: callSession.callDetails.pathwayType,
        status: callSession.callDetails.status,
        createdAt: callSession.createdAt
      }
    });

  } catch (error) {
    console.error('Call Sessions POST API Error:', error);
    return NextResponse.json(
      { error: 'Failed to create call session' },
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

    const { callId, blandStatus, duration, recordingUrl, summary, transcript } = await request.json();

    if (!callId || !blandStatus) {
      return NextResponse.json({ error: 'Call ID and status are required' }, { status: 400 });
    }

    await PersonaService.updateCallWithResults(callId, blandStatus, {
      duration,
      recordingUrl,
      summary,
      transcript
    });

    return NextResponse.json({
      success: true,
      message: 'Call session updated successfully'
    });

  } catch (error) {
    console.error('Call Sessions PUT API Error:', error);
    return NextResponse.json(
      { error: 'Failed to update call session' },
      { status: 500 }
    );
  }
}