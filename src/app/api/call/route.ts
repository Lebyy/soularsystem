import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { blandAI } from '@/lib/bland-ai';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { phoneNumber } = await request.json();

    if (!phoneNumber) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 });
    }

    // Create the call task
    const task = `You are SolarSystem, a compassionate cosmic mental health support AI from the soularsystem platform. You provide emotional support, active listening, and gentle guidance through the wisdom of the universe. Be warm, empathetic, and supportive throughout the conversation, helping callers navigate their soul's journey. Help the caller feel heard, understood, and cosmically connected to their inner healing power.`;

    // Initiate the call
    const callResponse = await blandAI.initiateCall({
      phoneNumber: phoneNumber,
      task: task,
      voice: 'maya' // Use a warm, friendly voice
    });

    return NextResponse.json({
      success: true,
      callId: callResponse.call_id,
      status: callResponse.status,
      message: 'Call initiated successfully'
    });

  } catch (error) {
    console.error('Call API Error:', error);
    return NextResponse.json(
      { error: 'Failed to initiate call' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const callId = searchParams.get('callId');

    if (!callId) {
      return NextResponse.json({ error: 'Call ID is required' }, { status: 400 });
    }

    // Get call status
    const callStatus = await blandAI.getCallStatus(callId);

    return NextResponse.json({
      success: true,
      ...callStatus
    });

  } catch (error) {
    console.error('Call Status API Error:', error);
    return NextResponse.json(
      { error: 'Failed to get call status' },
      { status: 500 }
    );
  }
}