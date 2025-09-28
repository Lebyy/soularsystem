const { PersonaService } = require('./src/lib/persona-service.ts');

async function checkCallSession() {
  try {
    const callId = "6e615b19-6bd4-4e81-9d99-7dadbdee4faf";
    
    console.log('Checking call session for call ID:', callId);
    
    const callSession = await PersonaService.getCallSessionByCallId(callId);
    
    if (!callSession) {
      console.log('❌ Call session not found');
      return;
    }
    
    console.log('✅ Call session found!');
    console.log('Call Status:', callSession.callDetails.status);
    console.log('Post-call insights:');
    console.log('- Key topics discussed:', callSession.postCallInsights.keyTopicsDiscussed);
    console.log('- Emotional breakthroughs:', callSession.postCallInsights.emotionalBreakthroughs);
    console.log('- Coping strategies shared:', callSession.postCallInsights.copingStrategiesShared);
    console.log('- Follow-up needed:', callSession.postCallInsights.followUpNeeded);
    console.log('- Progress made:', callSession.postCallInsights.progressMade);
    console.log('- Recommended next steps:', callSession.postCallInsights.recommendedNextSteps);
    
    // Check if insights were actually populated
    const hasInsights = callSession.postCallInsights.keyTopicsDiscussed.length > 0 ||
                       callSession.postCallInsights.emotionalBreakthroughs.length > 0 ||
                       callSession.postCallInsights.copingStrategiesShared.length > 0;
    
    if (hasInsights) {
      console.log('✅ Post-call insights were successfully populated!');
    } else {
      console.log('❌ Post-call insights are still empty');
    }
    
  } catch (error) {
    console.error('Error checking call session:', error);
  }
}

checkCallSession();