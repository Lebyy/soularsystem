import { NextRequest, NextResponse } from 'next/server';
import { PersonaService } from '@/lib/persona-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const callId = searchParams.get('callId');

    if (!callId) {
      return NextResponse.json({ error: 'Call ID is required' }, { status: 400 });
    }

    const callSession = await PersonaService.getCallSessionByCallId(callId);

    if (!callSession) {
      return NextResponse.json({ error: 'Call session not found' }, { status: 404 });
    }

    // Check if insights were populated
    const hasInsights = callSession.postCallInsights.keyTopicsDiscussed.length > 0 ||
                       callSession.postCallInsights.emotionalBreakthroughs.length > 0 ||
                       callSession.postCallInsights.copingStrategiesShared.length > 0;

    return NextResponse.json({
      success: true,
      callId: callSession.callId,
      status: callSession.callDetails.status,
      hasInsights: hasInsights,
      transcript: callSession.postCallInsights?.transcript || null,
      summary: callSession.postCallInsights?.summary || null,
      postCallInsights: callSession.postCallInsights,
      aiAnalysis: callSession.aiAnalysis,
      updatedAt: callSession.updatedAt
    });

  } catch (error) {
    console.error('Test Call Session API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch call session' },
      { status: 500 }
    );
  }
}