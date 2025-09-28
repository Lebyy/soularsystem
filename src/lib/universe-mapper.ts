import { IPersona } from './models/persona';

export interface CelestialBody {
  id: string;
  type: 'star' | 'planet' | 'moon' | 'asteroid' | 'blackhole' | 'nebula';
  position: [number, number, number];
  scale: number;
  color: string;
  intensity: number;
  metadata: {
    name: string;
    description: string;
    lifeStage?: string;
    traits?: string[];
    significance: number;
  };
}

export interface Connection {
  from: string;
  to: string;
  strength: number;
  type: 'neural' | 'trait' | 'memory';
}

export interface UniverseData {
  celestialBodies: CelestialBody[];
  connections: Connection[];
  metadata: {
    personaId: string;
    name: string;
    totalBodies: number;
    totalConnections: number;
  };
}

interface LifeStageMapping {
  stage: string;
  celestialType: CelestialBody['type'];
  baseColor: string;
  baseScale: number;
  description: string;
}

export class UniverseMapper {
  private static readonly LIFE_STAGE_MAPPINGS: LifeStageMapping[] = [
    { stage: 'personalIdentity', celestialType: 'star', baseColor: '#FFD700', baseScale: 2.0, description: 'Core Self' },
    { stage: 'familyUniverse', celestialType: 'planet', baseColor: '#8B4513', baseScale: 1.5, description: 'Family Bonds' },
    { stage: 'childhoodFormative', celestialType: 'moon', baseColor: '#87CEEB', baseScale: 0.8, description: 'Childhood Memories' },
    { stage: 'relationshipsRomantic', celestialType: 'planet', baseColor: '#FF69B4', baseScale: 1.3, description: 'Love & Romance' },
    { stage: 'socialUniverse', celestialType: 'asteroid', baseColor: '#32CD32', baseScale: 0.6, description: 'Social Connections' },
    { stage: 'professionalUniverse', celestialType: 'planet', baseColor: '#4169E1', baseScale: 1.4, description: 'Career & Work' },
    { stage: 'dailyLifePatterns', celestialType: 'moon', baseColor: '#DDA0DD', baseScale: 0.7, description: 'Daily Rhythms' },
    { stage: 'healthWellness', celestialType: 'nebula', baseColor: '#00FF7F', baseScale: 1.2, description: 'Health & Vitality' },
    { stage: 'innerWorld', celestialType: 'blackhole', baseColor: '#4B0082', baseScale: 1.0, description: 'Inner Depths' },
    { stage: 'materialFinancial', celestialType: 'asteroid', baseColor: '#FFD700', baseScale: 0.9, description: 'Material World' },
    { stage: 'traumaHealing', celestialType: 'nebula', baseColor: '#DC143C', baseScale: 1.1, description: 'Healing Journey' },
    { stage: 'futureVision', celestialType: 'star', baseColor: '#00BFFF', baseScale: 1.6, description: 'Future Dreams' }
  ];

  static createUniverse(persona: IPersona): UniverseData {
    const celestialBodies: CelestialBody[] = [];
    const connections: Connection[] = [];

    // Create central core star
    const coreStarId = this.createCoreStar(persona, celestialBodies);

    // Map universe data to celestial bodies
    if (persona.universeData) {
      Object.entries(persona.universeData).forEach(([stage, data], index) => {
        if (data && typeof data === 'object') {
          const bodyId = this.mapLifeStageToCelestialBody(stage, data, celestialBodies, index);
          
          // Connect to core star
          connections.push({
            from: coreStarId,
            to: bodyId,
            strength: this.calculateConnectionStrength(data),
            type: 'neural'
          });
        }
      });
    }

    // Add personality trait satellites
    if (persona.coreTraits) {
      Object.entries(persona.coreTraits).forEach(([trait, value], index) => {
        if (value && value !== 'unknown') {
          const bodyId = this.mapTraitToCelestialBody(trait, value, celestialBodies, index);
          connections.push({
            from: coreStarId,
            to: bodyId,
            strength: 0.7,
            type: 'trait'
          });
        }
      });
    }

    return {
      celestialBodies,
      connections,
      metadata: {
        personaId: persona._id?.toString() || 'unknown',
        name: persona.name,
        totalBodies: celestialBodies.length,
        totalConnections: connections.length
      }
    };
  }

  private static createCoreStar(persona: IPersona, celestialBodies: CelestialBody[]): string {
    const coreId = `core-${persona._id}`;
    
    celestialBodies.push({
      id: coreId,
      type: 'star',
      position: [0, 0, 0],
      scale: 2.5,
      color: this.getPersonalityColor(persona.coreTraits?.emotionalState || 'balanced'),
      intensity: 1.0,
      metadata: {
        name: persona.name,
        description: 'Core Self - The center of your universe',
        significance: 1.0
      }
    });

    return coreId;
  }

  private static mapLifeStageToCelestialBody(
    stage: string, 
    data: any, 
    celestialBodies: CelestialBody[], 
    index: number
  ): string {
    const mapping = this.LIFE_STAGE_MAPPINGS.find(m => m.stage === stage) || 
                   this.LIFE_STAGE_MAPPINGS[0];
    
    const bodyId = `${stage}-${index}`;
    const angle = (index * 2 * Math.PI) / 12;
    const radius = 8 + Math.random() * 4;

    celestialBodies.push({
      id: bodyId,
      type: mapping.celestialType,
      position: [
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 4,
        Math.sin(angle) * radius
      ],
      scale: mapping.baseScale * (0.8 + Math.random() * 0.4),
      color: this.adjustColorByData(mapping.baseColor, data),
      intensity: this.calculateIntensity(data),
      metadata: {
        name: mapping.description,
        description: `${mapping.description} - Life stage data`,
        lifeStage: stage,
        significance: this.calculateSignificance(data)
      }
    });

    return bodyId;
  }

  private static mapTraitToCelestialBody(
    trait: string, 
    value: any, 
    celestialBodies: CelestialBody[], 
    index: number
  ): string {
    const bodyId = `trait-${trait}-${index}`;
    const angle = (index * 2 * Math.PI) / 8;
    const radius = 4 + Math.random() * 2;

    celestialBodies.push({
      id: bodyId,
      type: 'moon',
      position: [
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 2,
        Math.sin(angle) * radius
      ],
      scale: 0.5 + Math.random() * 0.3,
      color: this.getTraitColor(trait, value),
      intensity: 0.6,
      metadata: {
        name: `${trait}: ${value}`,
        description: `Personality trait: ${trait}`,
        traits: [trait],
        significance: 0.7
      }
    });

    return bodyId;
  }

  private static getPersonalityColor(emotionalState: string): string {
    const colorMap: Record<string, string> = {
      calm: '#87CEEB',
      anxious: '#FF6347',
      excited: '#FFD700',
      depressed: '#4682B4',
      balanced: '#98FB98',
      unknown: '#D3D3D3'
    };
    return colorMap[emotionalState] || colorMap.unknown;
  }

  private static getTraitColor(trait: string, value: any): string {
    const traitColors: Record<string, string> = {
      emotionalState: '#FF69B4',
      communicationStyle: '#32CD32',
      primaryConcerns: '#FF4500',
      copingMechanisms: '#9370DB',
      triggers: '#DC143C',
      strengths: '#FFD700'
    };
    return traitColors[trait] || '#D3D3D3';
  }

  private static adjustColorByData(baseColor: string, data: any): string {
    // Simple color adjustment based on data complexity
    if (!data || Object.keys(data).length === 0) {
      return baseColor;
    }
    
    // Add slight variations based on data richness
    const complexity = Object.keys(data).length;
    const hue = complexity * 15; // Slight hue shift
    
    return baseColor; // For now, return base color
  }

  private static calculateIntensity(data: any): number {
    if (!data) return 0.3;
    
    const complexity = Object.keys(data).length;
    return Math.min(0.3 + (complexity * 0.1), 1.0);
  }

  private static calculateSignificance(data: any): number {
    if (!data) return 0.1;
    
    const complexity = Object.keys(data).length;
    return Math.min(0.1 + (complexity * 0.15), 1.0);
  }

  private static calculateConnectionStrength(data: any): number {
    if (!data) return 0.3;
    
    const complexity = Object.keys(data).length;
    return Math.min(0.3 + (complexity * 0.1), 1.0);
  }

  // Generate a sample universe for testing
  static generateSampleUniverse(): UniverseData {
    return {
      celestialBodies: [
        {
          id: 'core-sample',
          type: 'star',
          position: [0, 0, 0],
          scale: 2.5,
          color: '#FFD700',
          intensity: 1.0,
          metadata: {
            name: 'Core Self',
            description: 'The center of your universe',
            significance: 1.0
          }
        },
        {
          id: 'family-planet',
          type: 'planet',
          position: [5, 1, 3],
          scale: 1.5,
          color: '#8B4513',
          intensity: 0.8,
          metadata: {
            name: 'Family Universe',
            description: 'Family bonds and relationships',
            lifeStage: 'family',
            significance: 0.9
          }
        },
        {
          id: 'career-planet',
          type: 'planet',
          position: [-4, -1, 6],
          scale: 1.4,
          color: '#4169E1',
          intensity: 0.7,
          metadata: {
            name: 'Professional Universe',
            description: 'Career and work life',
            lifeStage: 'career',
            significance: 0.8
          }
        }
      ],
      connections: [
        {
          from: 'core-sample',
          to: 'family-planet',
          strength: 0.9,
          type: 'neural'
        },
        {
          from: 'core-sample',
          to: 'career-planet',
          strength: 0.8,
          type: 'neural'
        }
      ],
      metadata: {
        personaId: 'sample',
        name: 'Sample Universe',
        totalBodies: 3,
        totalConnections: 2
      }
    };
  }
}