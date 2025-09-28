import { BlandAIClient, BlandAI } from 'bland-ai';

// Types for our application (extending the SDK types)
export interface CallRequest {
  phoneNumber: string;
  task?: string;
  voice?: string;
  voiceSettings?: {
    speed?: number;
    stability?: number;
    similarityBoost?: number;
  };
  pathwayId?: string;
  firstSentence?: string;
  waitForGreeting?: boolean;
  record?: boolean;
  model?: BlandAI.ModelEnum;
  temperature?: number;
  webhook?: string;
}

export interface CallResponse {
  status: string;
  call_id: string;
  message?: string;
}

export interface CallStatusResponse {
  status: string;
  call_id: string;
  to: string;
  from: string;
  call_length: number;
  recording_url?: string;
  summary?: string;
  transcript?: string;
  concatenated_transcript?: string;
  created_at: string;
  completed_at?: string;
  // Additional fields from Bland AI API
  answered_by: string;
  corrected_duration: number;
  batch_id: string;
  error_message: string;
  transcripts: any[];
}

// Pathway types for conversational flows
export interface PathwayNode {
  id: string;
  name: string;
  instructions: string;
  conditions?: Array<{
    condition: string;
    next_node: string;
  }> | string;
  next_node?: string;
  is_global?: boolean;
  global_pathway_label?: string;
}

export interface PathwayTransition {
  from_node_id: string;
  to_node_id: string;
  label: string;
  conditions: string;
}

export interface Pathway {
  name: string;
  description: string;
  nodes: PathwayNode[];
  global_nodes?: PathwayNode[];
}

export interface ConversationalPathway {
  name: string;
  description: string;
  first_node_id?: string;
  nodes: PathwayNode[];
  global_nodes?: PathwayNode[];
  pathways?: PathwayTransition[];
}

export interface PathwayCallRequest extends CallRequest {
  pathway: ConversationalPathway;
}

// Bland AI service class using the official SDK
export class BlandAIService {
  private client: BlandAIClient;

  constructor(apiKey: string) {
    this.client = new BlandAIClient({
      apiKey: apiKey,
    });
  }

  // Initiate a call using the official SDK
  async initiateCall(request: CallRequest): Promise<CallResponse> {
    try {
      const callParams: any = {
        phoneNumber: request.phoneNumber,
        task: request.task,
        model: request.model || BlandAI.ModelEnum.Enhanced,
        temperature: request.temperature || 0.7,
      };

      // Add optional parameters if provided
      if (request.voice) callParams.voice = request.voice;
      if (request.pathwayId) callParams.pathwayId = request.pathwayId;
      if (request.firstSentence) callParams.firstSentence = request.firstSentence;
      if (request.waitForGreeting !== undefined) callParams.waitForGreeting = request.waitForGreeting;
      if (request.record !== undefined) callParams.record = request.record;
      if (request.webhook) callParams.webhook = request.webhook;

      const response = await this.client.call(callParams);
      
      return {
        status: 'initiated',
        call_id: response.callId || '',
        message: 'Call initiated successfully'
      };
    } catch (error: any) {
      console.error('Error initiating call:', error);
      throw new Error(`Failed to initiate call: ${error.message}`);
    }
  }

  // Get call status from Bland AI
  async getCallStatus(callId: string): Promise<CallStatusResponse> {
    try {
      // Use the correct SDK method to get call details
      const response = await this.client.calls.details(callId);
      
      return {
        status: response.queueStatus || 'in_progress',
        call_id: callId,
        to: response.to || '',
        from: response.from || '',
        call_length: response.callLength || 0,
        recording_url: undefined, // Not available in CallDetailsResponse
        summary: undefined, // Not available in CallDetailsResponse
        transcript: response.transcripts ? response.transcripts.map(t => t.text).join(' ') : '',
        concatenated_transcript: response.concatenatedTranscript || '',
        created_at: response.createdAt ? response.createdAt.toISOString() : new Date().toISOString(),
        completed_at: response.completed ? new Date().toISOString() : undefined,
        // Add the missing fields that are causing validation errors
        answered_by: response.answeredBy || '',
        corrected_duration: typeof response.correctedDuration === 'string' 
          ? parseFloat(response.correctedDuration) || 0 
          : response.correctedDuration || 0,
        batch_id: response.batchId || '',
        error_message: response.errorMessage || '',
        transcripts: response.transcripts ? response.transcripts.map(t => ({
          ...t,
          id: String(t.id) // Ensure id is always a string
        })) : []
      };
    } catch (error: any) {
      console.error('Error getting call status:', error);
      // For now, return a default in_progress status instead of throwing
      return {
        status: 'in_progress',
        call_id: callId,
        to: '',
        from: '',
        call_length: 0,
        created_at: new Date().toISOString(),
        // Add default values for missing fields
        answered_by: '',
        corrected_duration: 0,
        batch_id: '',
        error_message: '',
        transcripts: []
      };
    }
  }

  // Initiate a call with a pathway (simplified)
  async initiatePathwayCall(request: PathwayCallRequest): Promise<CallResponse> {
    try {
      // For now, just use the task field with pathway instructions
      const pathwayTask = `${request.task || ''}\n\nSolarSystem Cosmic Pathway: ${request.pathway.name}\n${request.pathway.description}\n\nRemember: You are part of the soularsystem platform, providing cosmic therapeutic support with universal wisdom and compassionate guidance.`;
      
      return await this.initiateCall({
        ...request,
        task: pathwayTask,
      });
    } catch (error: any) {
      console.error('Error initiating pathway call:', error);
      throw new Error(`Failed to initiate pathway call: ${error.message}`);
    }
  }
}

// Initialize the Bland AI service
const apiKey = process.env.NEXT_PUBLIC_BLAND_AI_API_KEY || process.env.BLAND_AI_API_KEY;

if (!apiKey) {
  console.warn('Bland AI API key not found. Please set NEXT_PUBLIC_BLAND_AI_API_KEY or BLAND_AI_API_KEY environment variable.');
}

export const blandAI = new BlandAIService(apiKey || '');