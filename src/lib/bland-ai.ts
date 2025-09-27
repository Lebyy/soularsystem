import axios from 'axios';

const BLAND_AI_API_URL = 'https://api.bland.ai/v1';

export interface CallRequest {
  phone_number: string;
  task: string;
  voice?: string;
  language?: string;
  model?: string;
  max_duration?: number;
}

export interface CallResponse {
  call_id: string;
  status: string;
  message?: string;
}

export class BlandAI {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async initiateCall(request: CallRequest): Promise<CallResponse> {
    try {
      const response = await axios.post(
        `${BLAND_AI_API_URL}/calls`,
        {
          phone_number: request.phone_number,
          task: request.task,
          voice: request.voice || 'maya',
          language: request.language || 'en',
          model: request.model || 'enhanced',
          max_duration: request.max_duration || 300, // 5 minutes default
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Bland AI API Error:', error);
      throw new Error('Failed to initiate call');
    }
  }

  async getCallStatus(callId: string): Promise<any> {
    try {
      const response = await axios.get(
        `${BLAND_AI_API_URL}/calls/${callId}`,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Bland AI API Error:', error);
      throw new Error('Failed to get call status');
    }
  }
}

// Default instance (will be initialized with env variable)
export const blandAI = new BlandAI(process.env.NEXT_PUBLIC_BLAND_AI_API_KEY || '');