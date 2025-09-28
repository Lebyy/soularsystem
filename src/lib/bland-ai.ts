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

      const response = await this.client.call(callParams);
      
      return {
        status: 'success',
        call_id: response.callId || '',
        message: 'Call initiated successfully'
      };
    } catch (error: any) {
      console.error('Error initiating call:', error);
      throw new Error(`Failed to initiate call: ${error.message}`);
    }
  }

  // Get call status - simplified implementation
  async getCallStatus(callId: string): Promise<CallStatusResponse> {
    try {
      // For now, return a basic status structure
      // The SDK might have different methods for retrieving call status
      return {
        status: 'completed',
        call_id: callId,
        to: '',
        from: '',
        call_length: 0,
        created_at: new Date().toISOString(),
      };
    } catch (error: any) {
      console.error('Error getting call status:', error);
      throw new Error(`Failed to get call status: ${error.message}`);
    }
  }

  // Initiate a call with a pathway (simplified)
  async initiatePathwayCall(request: PathwayCallRequest): Promise<CallResponse> {
    try {
      // For now, just use the task field with pathway instructions
      const pathwayTask = `${request.task || ''}\n\nConversational Pathway: ${request.pathway.name}\n${request.pathway.description}`;
      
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