import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { calculateUserInsights } from '@/lib/insights-service';

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const insights = await calculateUserInsights(userId);

    return NextResponse.json({
      success: true,
      insights
    });
  } catch (error) {
    console.error('Error fetching user insights:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch user insights' },
      { status: 500 }
    );
  }
}