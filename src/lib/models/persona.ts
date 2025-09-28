import mongoose, { Schema, Document } from 'mongoose';

// Interface for Persona document
export interface IPersona extends Document {
  userId: string;
  name: string;
  phoneNumber: string;
  
  // Core personality traits
  coreTraits: {
    emotionalState: 'calm' | 'anxious' | 'excited' | 'depressed' | 'balanced' | 'unknown';
    communicationStyle: 'direct' | 'gentle' | 'analytical' | 'emotional' | 'spiritual' | 'unknown';
    primaryConcerns: string[];
    copingMechanisms: string[];
    triggers: string[];
    strengths: string[];
  };
  
  // Therapeutic history
  therapeuticHistory: {
    totalCalls: number;
    lastCallDate?: Date;
    preferredPathwayType: 'full' | 'quick' | 'mixed';
    progressNotes: string[];
    breakthroughs: string[];
    recurringThemes: string[];
  };
  
  // Event occurrences and life updates
  lifeEvents: Array<{
    eventType: 'relationship' | 'career' | 'health' | 'family' | 'spiritual' | 'financial' | 'other';
    description: string;
    impact: 'positive' | 'negative' | 'neutral';
    date: Date;
    processed: boolean; // Whether this has been discussed in therapy
  }>;
  
  // AI conversation context
  conversationContext: {
    lastTopics: string[];
    currentGoals: string[];
    preferredApproach: string;
    energyLevel: 'low' | 'medium' | 'high';
    needsUrgentSupport: boolean;
  };
  
  // Comprehensive universe data from deep conversations
  universeData?: {
    personalIdentity?: any;
    familyUniverse?: any;
    childhoodFormative?: any;
    relationshipsRomantic?: any;
    socialUniverse?: any;
    professionalUniverse?: any;
    dailyLifePatterns?: any;
    healthWellness?: any;
    innerWorld?: any;
    materialFinancial?: any;
    traumaHealing?: any;
    futureVision?: any;
  };
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

// Persona Schema
const PersonaSchema: Schema = new Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true,
    unique: true
  },
  
  coreTraits: {
    emotionalState: {
      type: String,
      enum: ['calm', 'anxious', 'excited', 'depressed', 'balanced', 'unknown'],
      default: 'unknown'
    },
    communicationStyle: {
      type: String,
      enum: ['direct', 'gentle', 'analytical', 'emotional', 'spiritual', 'unknown'],
      default: 'unknown'
    },
    primaryConcerns: [{
      type: String
    }],
    copingMechanisms: [{
      type: String
    }],
    triggers: [{
      type: String
    }],
    strengths: [{
      type: String
    }]
  },
  
  therapeuticHistory: {
    totalCalls: {
      type: Number,
      default: 0
    },
    lastCallDate: {
      type: Date
    },
    preferredPathwayType: {
      type: String,
      enum: ['full', 'quick', 'mixed'],
      default: 'mixed'
    },
    progressNotes: [{
      type: String
    }],
    breakthroughs: [{
      type: String
    }],
    recurringThemes: [{
      type: String
    }]
  },
  
  lifeEvents: [{
    eventType: {
      type: String,
      enum: ['relationship', 'career', 'health', 'family', 'spiritual', 'financial', 'other'],
      required: true
    },
    description: {
      type: String,
      required: true
    },
    impact: {
      type: String,
      enum: ['positive', 'negative', 'neutral'],
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    processed: {
      type: Boolean,
      default: false
    }
  }],
  
  conversationContext: {
    lastTopics: [{
      type: String
    }],
    currentGoals: [{
      type: String
    }],
    preferredApproach: {
      type: String,
      default: ''
    },
    energyLevel: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    needsUrgentSupport: {
      type: Boolean,
      default: false
    }
  },

  universeData: {
    type: Schema.Types.Mixed,
    default: {}
  },

  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for better query performance
PersonaSchema.index({ userId: 1, phoneNumber: 1 });
PersonaSchema.index({ 'therapeuticHistory.lastCallDate': -1 });
PersonaSchema.index({ 'lifeEvents.processed': 1 });

// Export the model
export default mongoose.models.Persona || mongoose.model<IPersona>('Persona', PersonaSchema);