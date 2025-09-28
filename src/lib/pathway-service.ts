import { blandAI } from './bland-ai';
import { therapeuticInterviewPathway, quickCheckInPathway } from './therapeutic-pathways';
import type { CallResponse, CallStatusResponse, PathwayCallRequest } from './bland-ai';
import PersonaService from './persona-service';

export class PathwayService {
  /**
   * Start a full therapeutic interview pathway
   */
  static async startTherapeuticInterview(
    phoneNumber: string, 
    userName?: string,
    userId?: string
  ): Promise<CallResponse> {
    // Get persona context if userId is provided
    let personaContext = '';
    if (userId) {
      personaContext = await PersonaService.getPersonaContext(userId, phoneNumber);
    }
    
    // Create enhanced pathway with persona context in the first node
    const enhancedPathway = { ...therapeuticInterviewPathway };
    if (personaContext) {
      enhancedPathway.nodes = enhancedPathway.nodes.map(node => {
        if (node.id === 'welcome') {
          return {
            ...node,
            instructions: `${node.instructions}\n\nIMPORTANT USER CONTEXT:\n${personaContext}\n\nUse this context to personalize the conversation and reference previous sessions, concerns, and progress.`
          };
        }
        return node;
      });
    }
    
    const firstSentence = userName 
      ? `Hello ${userName}, welcome back to your Deep Soul Journey with SoularSystem. I'm here to provide you with compassionate support and guidance. How are you feeling today?`
      : "Hello, welcome to your Deep Soul Journey with SoularSystem. I'm here to provide you with compassionate support and guidance. How are you feeling today?";
    
    const response = await blandAI.initiatePathwayCall({
      phoneNumber,
      pathway: enhancedPathway,
      firstSentence
    });
    
    // Create call session record if userId is provided
    if (userId && response.call_id) {
      await PersonaService.createCallSession(
        response.call_id,
        userId,
        phoneNumber,
        'full',
        personaContext
      );
    }
    
    return response;
  }

  // Start a quick check-in call
  static async startQuickCheckIn(
    phoneNumber: string, 
    userName?: string,
    userId?: string
  ): Promise<CallResponse> {
    // Get persona context if userId is provided
    let personaContext = '';
    if (userId) {
      personaContext = await PersonaService.getPersonaContext(userId, phoneNumber);
    }
    
    // Create enhanced pathway with persona context in the first node
    const enhancedPathway = { ...quickCheckInPathway };
    if (personaContext) {
      enhancedPathway.nodes = enhancedPathway.nodes.map(node => {
        if (node.id === 'greeting') {
          return {
            ...node,
            instructions: `${node.instructions}\n\nIMPORTANT USER CONTEXT:\n${personaContext}\n\nUse this context to provide personalized support and reference any ongoing concerns.`
          };
        }
        return node;
      });
    }
    
    const firstSentence = userName 
      ? `Hi ${userName}, this is your SoularSystem check-in. How are you doing today?`
      : "Hi, this is your SoularSystem check-in. How are you doing today?";
    
    const response = await blandAI.initiatePathwayCall({
      phoneNumber,
      pathway: enhancedPathway,
      firstSentence
    });
    
    // Create call session record if userId is provided
    if (userId && response.call_id) {
      await PersonaService.createCallSession(
        response.call_id,
        userId,
        phoneNumber,
        'quick',
        personaContext
      );
    }
    
    return response;
  }

  // Get call status
  static async getCallStatus(callId: string): Promise<any> {
    const status = await blandAI.getCallStatus(callId);
    
    // Update call session if it exists
    try {
      await PersonaService.updateCallWithResults(callId, status.status, {
        duration: status.call_length,
        recordingUrl: status.recording_url,
        summary: status.summary,
        transcript: status.transcript || status.concatenated_transcript
      });
    } catch (error) {
      console.warn('Failed to update call session:', error);
    }
    
    return status;
  }

  /**
   * Validate phone number format
   */
  static validatePhoneNumber(phoneNumber: string): boolean {
    // Basic phone number validation (US format)
    const phoneRegex = /^\+?1?[-.\s]?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})$/;
    return phoneRegex.test(phoneNumber.replace(/\s+/g, ''));
  }

  /**
   * Format phone number for API
   */
  static formatPhoneNumber(phoneNumber: string): string {
    // Remove all non-digit characters
    const digits = phoneNumber.replace(/\D/g, '');
    
    // Add +1 if it's a 10-digit US number
    if (digits.length === 10) {
      return `+1${digits}`;
    }
    
    // Add + if it doesn't start with it
    if (digits.length === 11 && digits.startsWith('1')) {
      return `+${digits}`;
    }
    
    return phoneNumber;
  }
}