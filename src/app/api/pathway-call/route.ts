import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { PathwayService } from '@/lib/pathway-service';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { phoneNumber, pathwayType, userName } = await request.json();

    // Validate required fields
    if (!phoneNumber) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 });
    }

    if (!pathwayType || !['full', 'quick'].includes(pathwayType)) {
      return NextResponse.json({ error: 'Valid pathway type is required (full or quick)' }, { status: 400 });
    }

    // Validate phone number format
    if (!PathwayService.validatePhoneNumber(phoneNumber)) {
      return NextResponse.json({ error: 'Invalid phone number format' }, { status: 400 });
    }

    // Format phone number
    const formattedPhone = PathwayService.formatPhoneNumber(phoneNumber);

    let callResponse;

    // Initiate the appropriate pathway call
    if (pathwayType === 'full') {
      callResponse = await PathwayService.startTherapeuticInterview(formattedPhone, userName, userId);
    } else {
      callResponse = await PathwayService.startQuickCheckIn(formattedPhone, userName, userId);
    }

    return NextResponse.json({
      success: true,
      callId: callResponse.call_id,
      status: callResponse.status,
      pathwayType,
      message: `${pathwayType === 'full' ? 'Therapeutic interview' : 'Quick check-in'} initiated successfully`
    });

  } catch (error) {
    console.error('Pathway Call API Error:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Failed to initiate pathway call',
        success: false 
      },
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
    const callStatus = await PathwayService.getCallStatus(callId);

    return NextResponse.json({
      success: true,
      callId,
      ...callStatus
    });

  } catch (error) {
    console.error('Get Call Status API Error:', error);
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Failed to get call status',
        success: false 
      },
      { status: 500 }
    );
  }
}