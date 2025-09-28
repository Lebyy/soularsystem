import { Star, Sparkles, Zap, Heart, Brain, Target } from 'lucide-react';

export interface ExtractedInsights {
  keyTopics: string[];
  emotionalBreakthroughs: string[];
  copingStrategies: string[];
  progressIndicators: string[];
  cosmicSummary: string;
  progressPercentage: number;
  stellarMilestones: Array<{
    type: 'topic' | 'breakthrough' | 'strategy' | 'progress';
    content: string;
    icon: any;
    achieved: boolean;
  }>;
}

export class AIDataExtractor {
  /**
   * Extract displayable insights from either structured data or AI-generated universe data
   */
  static extractInsights(callSession: any): ExtractedInsights {
    // Check if we have traditional structured data
    if (callSession.postCallInsights && this.hasStructuredData(callSession.postCallInsights)) {
      return this.extractFromStructuredData(callSession);
    }
    
    // Check if we have AI-generated universe data
    if (callSession.universeData || callSession.cosmicNarrative) {
      return this.extractFromUniverseData(callSession);
    }
    
    // Fallback for minimal data
    return this.createFallbackInsights(callSession);
  }

  /**
   * Check if we have traditional structured data
   */
  private static hasStructuredData(postCallInsights: any): boolean {
    return postCallInsights && (
      (postCallInsights.keyTopicsDiscussed && postCallInsights.keyTopicsDiscussed.length > 0) ||
      (postCallInsights.emotionalBreakthroughs && postCallInsights.emotionalBreakthroughs.length > 0) ||
      (postCallInsights.copingStrategiesShared && postCallInsights.copingStrategiesShared.length > 0)
    );
  }

  /**
   * Extract insights from traditional structured data
   */
  private static extractFromStructuredData(callSession: any): ExtractedInsights {
    const insights = callSession.postCallInsights;
    
    const keyTopics = insights.keyTopicsDiscussed || [];
    const emotionalBreakthroughs = insights.emotionalBreakthroughs || [];
    const copingStrategies = insights.copingStrategiesShared || [];
    const progressIndicators = insights.progressMade || [];

    return {
      keyTopics,
      emotionalBreakthroughs,
      copingStrategies,
      progressIndicators,
      cosmicSummary: this.generateCosmicSummary(keyTopics, emotionalBreakthroughs, copingStrategies),
      progressPercentage: this.calculateProgressPercentage(keyTopics, emotionalBreakthroughs, copingStrategies, progressIndicators),
      stellarMilestones: this.createStellarMilestones(keyTopics, emotionalBreakthroughs, copingStrategies, progressIndicators)
    };
  }

  /**
   * Extract insights from AI-generated universe data
   */
  private static extractFromUniverseData(callSession: any): ExtractedInsights {
    const universeData = callSession.universeData || {};
    const cosmicNarrative = callSession.cosmicNarrative || universeData.narrative || '';
    
    // Use AI to parse the universe data into displayable components
    const extractedTopics = this.parseAITopics(cosmicNarrative, universeData);
    const extractedBreakthroughs = this.parseAIBreakthroughs(cosmicNarrative, universeData);
    const extractedStrategies = this.parseAIStrategies(cosmicNarrative, universeData);
    const extractedProgress = this.parseAIProgress(cosmicNarrative, universeData);

    return {
      keyTopics: extractedTopics,
      emotionalBreakthroughs: extractedBreakthroughs,
      copingStrategies: extractedStrategies,
      progressIndicators: extractedProgress,
      cosmicSummary: this.summarizeUniverseData(cosmicNarrative, universeData),
      progressPercentage: this.calculateProgressPercentage(extractedTopics, extractedBreakthroughs, extractedStrategies, extractedProgress),
      stellarMilestones: this.createStellarMilestones(extractedTopics, extractedBreakthroughs, extractedStrategies, extractedProgress)
    };
  }

  /**
   * Parse AI-generated content to extract key topics
   */
  private static parseAITopics(narrative: string, universeData: any): string[] {
    // Look for topic indicators in AI narrative
    const topicKeywords = ['explored', 'discussed', 'focused on', 'addressed', 'examined'];
    const topics: string[] = [];
    
    // Extract from universe data if available
    if (universeData.stellarInsights) {
      topics.push(...this.extractFromAIText(universeData.stellarInsights, topicKeywords));
    }
    
    // Extract from narrative
    if (narrative) {
      topics.push(...this.extractFromAIText(narrative, topicKeywords));
    }
    
    // Fallback cosmic topics
    if (topics.length === 0) {
      topics.push('Cosmic Self-Discovery', 'Stellar Emotional Patterns', 'Galactic Healing Journey');
    }
    
    return topics.slice(0, 5); // Limit to 5 topics
  }

  /**
   * Parse AI-generated content to extract emotional breakthroughs
   */
  private static parseAIBreakthroughs(narrative: string, universeData: any): string[] {
    const breakthroughKeywords = ['breakthrough', 'realization', 'insight', 'awakening', 'clarity', 'understanding'];
    const breakthroughs: string[] = [];
    
    if (universeData.emotionalConstellations) {
      breakthroughs.push(...this.extractFromAIText(universeData.emotionalConstellations, breakthroughKeywords));
    }
    
    if (narrative) {
      breakthroughs.push(...this.extractFromAIText(narrative, breakthroughKeywords));
    }
    
    if (breakthroughs.length === 0) {
      breakthroughs.push('Cosmic Emotional Alignment', 'Stellar Self-Awareness');
    }
    
    return breakthroughs.slice(0, 3);
  }

  /**
   * Parse AI-generated content to extract coping strategies
   */
  private static parseAIStrategies(narrative: string, universeData: any): string[] {
    const strategyKeywords = ['strategy', 'technique', 'approach', 'method', 'practice', 'tool'];
    const strategies: string[] = [];
    
    if (universeData.healingGalaxies) {
      strategies.push(...this.extractFromAIText(universeData.healingGalaxies, strategyKeywords));
    }
    
    if (narrative) {
      strategies.push(...this.extractFromAIText(narrative, strategyKeywords));
    }
    
    if (strategies.length === 0) {
      strategies.push('Cosmic Breathing Techniques', 'Stellar Mindfulness');
    }
    
    return strategies.slice(0, 4);
  }

  /**
   * Parse AI-generated content to extract progress indicators
   */
  private static parseAIProgress(narrative: string, universeData: any): string[] {
    const progressKeywords = ['progress', 'growth', 'improvement', 'development', 'advancement', 'evolution'];
    const progress: string[] = [];
    
    if (universeData.progressGalaxies) {
      progress.push(...this.extractFromAIText(universeData.progressGalaxies, progressKeywords));
    }
    
    if (narrative) {
      progress.push(...this.extractFromAIText(narrative, progressKeywords));
    }
    
    if (progress.length === 0) {
      progress.push('Cosmic Consciousness Expansion', 'Stellar Emotional Stability');
    }
    
    return progress.slice(0, 3);
  }

  /**
   * Extract relevant content from AI text based on keywords
   */
  private static extractFromAIText(text: string, keywords: string[]): string[] {
    if (!text) return [];
    
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 10);
    const relevant: string[] = [];
    
    sentences.forEach(sentence => {
      const lowerSentence = sentence.toLowerCase();
      if (keywords.some(keyword => lowerSentence.includes(keyword))) {
        // Clean and format the sentence
        const cleaned = sentence.trim()
          .replace(/^(and|but|so|then|also)\s+/i, '')
          .replace(/\s+/g, ' ');
        
        if (cleaned.length > 5 && cleaned.length < 100) {
          relevant.push(cleaned);
        }
      }
    });
    
    return relevant;
  }

  /**
   * Calculate progress percentage based on extracted insights
   */
  private static calculateProgressPercentage(
    topics: string[], 
    breakthroughs: string[], 
    strategies: string[], 
    progress: string[]
  ): number {
    const totalPossibleInsights = 10; // Maximum expected insights
    const actualInsights = topics.length + breakthroughs.length + strategies.length + progress.length;
    const percentage = Math.min(100, Math.round((actualInsights / totalPossibleInsights) * 100));
    
    // Ensure minimum 25% for any completed journey
    return Math.max(25, percentage);
  }

  /**
   * Generate a cosmic summary from extracted data
   */
  private static generateCosmicSummary(topics: string[], breakthroughs: string[], strategies: string[]): string {
    const totalInsights = topics.length + breakthroughs.length + strategies.length;
    
    if (totalInsights === 0) {
      return "A cosmic journey of self-discovery awaits in the therapeutic universe.";
    }
    
    const summaryParts = [];
    
    if (topics.length > 0) {
      summaryParts.push(`explored ${topics.length} stellar topic${topics.length > 1 ? 's' : ''}`);
    }
    
    if (breakthroughs.length > 0) {
      summaryParts.push(`achieved ${breakthroughs.length} cosmic breakthrough${breakthroughs.length > 1 ? 's' : ''}`);
    }
    
    if (strategies.length > 0) {
      summaryParts.push(`discovered ${strategies.length} healing strateg${strategies.length > 1 ? 'ies' : 'y'}`);
    }
    
    return `This cosmic journey ${summaryParts.join(', ')}, illuminating new pathways in the therapeutic universe.`;
  }

  /**
   * Summarize AI universe data
   */
  private static summarizeUniverseData(narrative: string, universeData: any): string {
    if (narrative && narrative.length > 50) {
      // Extract first meaningful sentence from narrative
      const sentences = narrative.split(/[.!?]+/);
      const firstSentence = sentences.find(s => s.trim().length > 20);
      if (firstSentence) {
        return `${firstSentence.trim()}.`;
      }
    }
    
    return "A profound cosmic journey through the therapeutic universe, revealing new dimensions of healing and self-discovery.";
  }

  /**
   * Create stellar milestones from extracted data
   */
  private static createStellarMilestones(
    topics: string[], 
    breakthroughs: string[], 
    strategies: string[], 
    progress: string[]
  ): Array<{
    type: 'topic' | 'breakthrough' | 'strategy' | 'progress';
    content: string;
    icon: any;
    achieved: boolean;
  }> {
    const milestones: Array<{
      type: 'topic' | 'breakthrough' | 'strategy' | 'progress';
      content: string;
      icon: any;
      achieved: boolean;
    }> = [];
    
    // Add topic milestones
    topics.forEach(topic => {
      milestones.push({
        type: 'topic' as const,
        content: topic,
        icon: Sparkles,
        achieved: true
      });
    });
    
    // Add breakthrough milestones
    breakthroughs.forEach(breakthrough => {
      milestones.push({
        type: 'breakthrough' as const,
        content: breakthrough,
        icon: Star,
        achieved: true
      });
    });
    
    // Add strategy milestones
    strategies.forEach(strategy => {
      milestones.push({
        type: 'strategy' as const,
        content: strategy,
        icon: Zap,
        achieved: true
      });
    });
    
    // Add progress milestones
    progress.forEach(prog => {
      milestones.push({
        type: 'progress' as const,
        content: prog,
        icon: Target,
        achieved: true
      });
    });
    
    return milestones.slice(0, 6); // Limit to 6 milestones for display
  }

  /**
   * Create fallback insights when minimal data is available
   */
  private static createFallbackInsights(callSession: any): ExtractedInsights {
    const pathwayType = callSession.callDetails?.pathwayType || 'universe';
    
    const topics = [`${pathwayType.charAt(0).toUpperCase() + pathwayType.slice(1)} Pathway Exploration`];
    const breakthroughs = ['Cosmic Self-Awareness'];
    const strategies = ['Universal Healing Techniques'];
    const progress = ['Stellar Journey Initiated'];

    return {
      keyTopics: topics,
      emotionalBreakthroughs: breakthroughs,
      copingStrategies: strategies,
      progressIndicators: progress,
      cosmicSummary: `A ${pathwayType} cosmic journey through the therapeutic universe, beginning the path of stellar self-discovery.`,
      progressPercentage: this.calculateProgressPercentage(topics, breakthroughs, strategies, progress),
      stellarMilestones: [
        {
          type: 'topic' as const,
          content: 'Cosmic Journey Initiated',
          icon: Star,
          achieved: true
        },
        {
          type: 'breakthrough' as const,
          content: 'Universal Connection Established',
          icon: Sparkles,
          achieved: true
        }
      ]
    };
  }
}