import mongoose, { Schema, Document } from 'mongoose';

// Interface for Call Session document
export interface ICallSession extends Document {
  callId: string;
  userId: string;
  personaId: string;
  
  // Call details
  callDetails: {
    phoneNumber: string;
    pathwayType: 'full' | 'quick' | 'universe';
    duration?: number; // in seconds
    status: 'initiated' | 'in_progress' | 'completed' | 'failed' | 'cancelled';
    startTime: Date;
    endTime?: Date;
  };
  
  // Pre-call context
  preCallContext: {
    recentLifeEvents: string[];
    currentEmotionalState: string;
    specificConcerns: string[];
    goalForSession: string;
  };
  
  // Post-call insights (populated after call completion)
  postCallInsights: {
    transcript?: string;
    summary?: string;
    keyTopicsDiscussed: string[];
    emotionalBreakthroughs: string[];
    copingStrategiesShared: string[];
    followUpNeeded: boolean;
    urgentConcerns: string[];
    progressMade: string[];
    recommendedNextSteps: string[];
  };
  
  // AI analysis
  aiAnalysis: {
    sentimentAnalysis: {
      overall: 'positive' | 'negative' | 'neutral' | 'mixed';
      progression: 'improved' | 'declined' | 'stable';
    };
    riskAssessment: {
      level: 'low' | 'medium' | 'high';
      factors: string[];
    };
    therapeuticGoals: string[];
    recommendedPathway: 'full' | 'quick' | 'specialized';
  };
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

// Call Session Schema
const CallSessionSchema: Schema = new Schema({
  callId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  userId: {
    type: String,
    required: true,
    index: true
  },
  personaId: {
    type: Schema.Types.ObjectId,
    ref: 'Persona',
    required: true,
    index: true
  },
  
  callDetails: {
    phoneNumber: {
      type: String,
      required: true
    },
    pathwayType: {
      type: String,
      enum: ['full', 'quick', 'universe'],
      required: true
    },
    duration: {
      type: Number
    },
    status: {
      type: String,
      enum: ['initiated', 'in_progress', 'completed', 'failed', 'cancelled'],
      default: 'initiated'
    },
    startTime: {
      type: Date,
      required: true,
      default: Date.now
    },
    endTime: {
      type: Date
    }
  },
  
  preCallContext: {
    recentLifeEvents: [{
      type: String
    }],
    currentEmotionalState: {
      type: String,
      default: ''
    },
    specificConcerns: [{
      type: String
    }],
    goalForSession: {
      type: String,
      default: ''
    }
  },
  
  postCallInsights: {
    transcript: {
      type: String
    },
    summary: {
      type: String
    },
    keyTopicsDiscussed: [{
      type: String
    }],
    emotionalBreakthroughs: [{
      type: String
    }],
    copingStrategiesShared: [{
      type: String
    }],
    followUpNeeded: {
      type: Boolean,
      default: false
    },
    urgentConcerns: [{
      type: String
    }],
    progressMade: [{
      type: String
    }],
    recommendedNextSteps: [{
      type: String
    }]
  },
  
  aiAnalysis: {
    sentimentAnalysis: {
      overall: {
        type: String,
        enum: ['positive', 'negative', 'neutral', 'mixed']
      },
      progression: {
        type: String,
        enum: ['improved', 'declined', 'stable']
      }
    },
    riskAssessment: {
      level: {
        type: String,
        enum: ['low', 'medium', 'high']
      },
      factors: [{
        type: String
      }]
    },
    therapeuticGoals: [{
      type: String
    }],
    recommendedPathway: {
      type: String,
      enum: ['full', 'quick', 'specialized']
    }
  }
}, {
  timestamps: true
});

// Indexes for better query performance
CallSessionSchema.index({ userId: 1, createdAt: -1 });
CallSessionSchema.index({ personaId: 1, createdAt: -1 });
CallSessionSchema.index({ 'callDetails.status': 1 });
CallSessionSchema.index({ 'postCallInsights.followUpNeeded': 1 });

// Export the model
export default mongoose.models.CallSession || mongoose.model<ICallSession>('CallSession', CallSessionSchema);