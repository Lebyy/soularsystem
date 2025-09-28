import { NextRequest, NextResponse } from 'next/server';
import { PersonaService } from '@/lib/persona-service';
import { OpenAIService } from '@/lib/openai-service';

// Bland AI webhook payload interface
interface BlandAIWebhookPayload {
  call_id: string;
  status: string;
  to: string;
  from: string;
  call_length: number;
  recording_url?: string;
  summary?: string;
  transcript?: string;
  concatenated_transcript?: string;
  created_at: string;
  completed_at?: string;
  variables?: Record<string, any>;
}

export async function POST(request: NextRequest) {
  try {
    const payload: BlandAIWebhookPayload = await request.json();
    
    console.log('Received Bland AI webhook:', {
      call_id: payload.call_id,
      status: payload.status,
      call_length: payload.call_length,
      has_transcript: !!payload.transcript || !!payload.concatenated_transcript
    });

    // Only process completed calls
    if (payload.status !== 'completed') {
      return NextResponse.json({ 
        success: true, 
        message: 'Call not completed yet' 
      });
    }

    const callId = payload.call_id;
    const transcript = payload.transcript || payload.concatenated_transcript || '';

    // Update call session with basic results
    await PersonaService.updateCallWithResults(callId, payload.status, {
      duration: payload.call_length,
      recordingUrl: payload.recording_url,
      summary: payload.summary,
      transcript: transcript
    });

    // If we have a transcript, analyze it for insights
    if (transcript && transcript.trim().length > 0) {
      try {
        // Get the call session to access persona data
        const callSession = await PersonaService.getCallSessionByCallId(callId);
        
        if (callSession) {
          // Analyze the conversation using OpenAI
          const analysis = await OpenAIService.analyzeCallSession(callSession);
          
          console.log('OpenAI Analysis Result:', JSON.stringify(analysis, null, 2));
          
          // Extract insights from the analysis
          const insights = {
            keyTopics: analysis.keyThemes || [],
            breakthroughs: analysis.emotionalInsights?.filter(insight => 
              insight.toLowerCase().includes('breakthrough') || 
              insight.toLowerCase().includes('progress') ||
              insight.toLowerCase().includes('realization')
            ) || [],
            newConcerns: analysis.emotionalInsights?.filter(insight => 
              insight.toLowerCase().includes('concern') || 
              insight.toLowerCase().includes('worry') ||
              insight.toLowerCase().includes('anxiety')
            ) || [],
            copingStrategies: analysis.recommendedActions?.filter(action => 
              action.toLowerCase().includes('coping') || 
              action.toLowerCase().includes('strategy') ||
              action.toLowerCase().includes('technique')
            ) || [],
            emotionalState: analysis.progressAssessment || 'unknown'
          };
          
          console.log('Extracted Insights:', JSON.stringify(insights, null, 2));

          // Update the call session with extracted insights
          await PersonaService.updateCallSessionInsights(callId, {
            keyTopicsDiscussed: insights.keyTopics,
            emotionalBreakthroughs: insights.breakthroughs,
            copingStrategiesShared: insights.copingStrategies,
            followUpNeeded: analysis.urgencyLevel === 'high',
            urgentConcerns: insights.newConcerns.filter(concern => 
              analysis.urgencyLevel === 'high'
            ),
            progressMade: insights.breakthroughs,
            recommendedNextSteps: analysis.followUpSuggestions || []
          });

          // Update persona with insights
          await PersonaService.updatePersonaFromCall(callId, insights);

          // Check if this is a universe building call and process comprehensive data
          // Now 'full' pathway is used for universe building
          if (callSession.callDetails.pathwayType === 'universe' || callSession.callDetails.pathwayType === 'full') {
            try {
              console.log('Processing universe building call for comprehensive data extraction...');
              await PersonaService.processUniverseBuildingCall(callId);
              console.log('Successfully processed universe building call:', callId);
            } catch (universeError) {
              console.error('Error processing universe building call:', universeError);
              // Continue execution even if universe processing fails
            }
          }

          console.log('Successfully processed call insights for:', callId);
        }
      } catch (analysisError) {
        console.error('Error analyzing call transcript:', analysisError);
        // Continue execution even if analysis fails
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Webhook processed successfully',
      call_id: callId
    });

  } catch (error) {
    console.error('Bland AI webhook error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to process webhook' 
      },
      { status: 500 }
    );
  }
}

// Handle GET requests for webhook verification
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    message: 'Bland AI webhook endpoint is active',
    timestamp: new Date().toISOString()
  });
}