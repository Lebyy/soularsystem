import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface PersonaProfile {
  id: string;
  name: string;
  
  // Core emotional states (0-1 scale)
  anxiety: number;
  depression: number;
  confidence: number;
  creativity: number;
  social_connection: number;
  resilience: number;
  
  // Life domains (0-1 scale)
  career_satisfaction: number;
  relationship_health: number;
  family_dynamics: number;
  physical_health: number;
  financial_stress: number;
  
  // Personality traits
  introversion_extraversion: number; // 0 = introvert, 1 = extravert
  openness_to_experience: number;
  conscientiousness: number;
  agreeableness: number;
  neuroticism: number;
  
  // Life stage and context
  age_group: 'young_adult' | 'adult' | 'middle_aged' | 'senior';
  life_phase: 'exploring' | 'building' | 'maintaining' | 'transitioning' | 'reflecting';
  
  // Therapeutic goals
  primary_goals: string[];
  trauma_history: boolean;
  support_system_strength: number;
}

export interface ModelAssignment {
  modelPath: string;
  modelName: string;
  category: 'planets' | 'spaceships' | 'stations' | 'celestial';
  significance: number; // 0-1, how important this model is for this persona
  symbolism: string;
  position_priority: 'center' | 'inner_orbit' | 'outer_orbit' | 'distant';
  animation_style: 'stable' | 'gentle' | 'dynamic' | 'chaotic';
  emotional_resonance: string[];
  therapeutic_meaning: string;
}

export class PersonaModelMapper {
  private modelLoader: GLTFLoader;
  private availableModels: Map<string, string> = new Map();
  private modelCatalog!: {
    planets: Array<{ path: string; emotionalWeight: Record<string, number>; significance: number }>;
    spaceships: Array<{ path: string; emotionalWeight: Record<string, number>; significance: number }>;
    stations: Array<{ path: string; emotionalWeight: Record<string, number>; significance: number }>;
    celestial: Array<{ path: string; emotionalWeight: Record<string, number>; significance: number }>;
  };

  constructor() {
    this.modelLoader = new GLTFLoader();
    this.initializeModelCatalog();
  }

  private initializeModelCatalog(): void {
    this.modelCatalog = {
      // Planets - for stable, grounded personas
      planets: [
        { path: '/assets/3d/models/planets/Planet.glb', emotionalWeight: { calm: 0.9, stable: 0.8 }, significance: 0.8 },
        { path: '/assets/3d/models/planets/Planet (1).glb', emotionalWeight: { angry: 0.7, passionate: 0.8 }, significance: 0.7 },
        { path: '/assets/3d/models/planets/Planet (2).glb', emotionalWeight: { confident: 0.9, powerful: 0.8 }, significance: 0.9 },
        { path: '/assets/3d/models/planets/Planet (3).glb', emotionalWeight: { contemplative: 0.8, wise: 0.7 }, significance: 0.8 },
        { path: '/assets/3d/models/planets/Planet (4).glb', emotionalWeight: { mysterious: 0.8, deep: 0.7 }, significance: 0.7 }
      ],

      // Spaceships - for dynamic, adventurous personas
      spaceships: [
        { path: '/assets/3d/models/spaceships/Space Shuttle.glb', emotionalWeight: { adventurous: 0.9, practical: 0.8 }, significance: 0.8 },
        { path: '/assets/3d/models/spaceships/Spaceship (1).glb', emotionalWeight: { aggressive: 0.8, determined: 0.7 }, significance: 0.7 },
        { path: '/assets/3d/models/spaceships/spaceship.glb', emotionalWeight: { social: 0.8, communicative: 0.7 }, significance: 0.6 }
      ],

      // Stations - for structured, organized personas
      stations: [
        { path: '/assets/3d/models/stations/Space Colony 01.glb', emotionalWeight: { analytical: 0.9, focused: 0.8 }, significance: 0.8 },
        { path: '/assets/3d/models/stations/Wikiplanet Space Station (WSS).glb', emotionalWeight: { nurturing: 0.8, protective: 0.7 }, significance: 0.7 }
      ],

      // Celestial objects - for emotional, spiritual personas
      celestial: [
        { path: '/assets/3d/models/celestial/Moon.glb', emotionalWeight: { melancholic: 0.8, reflective: 0.7 }, significance: 0.7 },
        { path: '/assets/3d/models/celestial/Astronaut.glb', emotionalWeight: { lonely: 0.7, brave: 0.8 }, significance: 0.6 }
      ]
    };
  }

  /**
   * Main function to analyze persona and assign meaningful 3D models
   */
  public analyzePersonaAndAssignModels(persona: PersonaProfile): ModelAssignment[] {
    const assignments: ModelAssignment[] = [];
    
    // 1. Core Self Planet - Always present, represents the person's core identity
    assignments.push(this.assignCoreSelfPlanet(persona));
    
    // 2. Emotional State Celestial Bodies
    assignments.push(...this.assignEmotionalCelestialBodies(persona));
    
    // 3. Journey/Progress Spaceships
    assignments.push(...this.assignJourneySpaceships(persona));
    
    // 4. Support System Stations
    assignments.push(...this.assignSupportStations(persona));
    
    // 5. Special Context Models
    assignments.push(...this.assignSpecialContextModels(persona));
    
    return this.optimizeAssignments(assignments);
  }

  private assignCoreSelfPlanet(persona: PersonaProfile): ModelAssignment {
    // Choose planet based on overall stability and life satisfaction
    const stability = (persona.resilience + persona.confidence + (1 - persona.neuroticism)) / 3;
    const life_satisfaction = (persona.career_satisfaction + persona.relationship_health + persona.family_dynamics) / 3;
    
    let planetChoice = 'planet_1'; // Default
    let symbolism = 'Your core self';
    
    if (stability > 0.8 && life_satisfaction > 0.7) {
      planetChoice = 'planet_1'; // Most stable/beautiful planet
      symbolism = 'Your strong, stable core self - a beacon of resilience and growth';
    } else if (stability > 0.6) {
      planetChoice = 'planet_2';
      symbolism = 'Your evolving self - finding balance and building strength';
    } else if (stability > 0.4) {
      planetChoice = 'planet_3';
      symbolism = 'Your adaptive self - weathering challenges with determination';
    } else if (stability > 0.2) {
      planetChoice = 'planet_4';
      symbolism = 'Your resilient self - finding light in difficult times';
    } else {
      planetChoice = 'planet_5';
      symbolism = 'Your courageous self - facing storms with inner strength';
    }

    return {
      modelPath: this.availableModels.get(planetChoice)!,
      modelName: planetChoice,
      category: 'planets',
      significance: 1.0, // Always highest significance
      symbolism,
      position_priority: 'center',
      animation_style: stability > 0.6 ? 'stable' : 'gentle',
      emotional_resonance: ['identity', 'core_self', 'stability'],
      therapeutic_meaning: 'Represents your fundamental self and inner strength. This is your anchor in the universe.'
    };
  }

  private assignEmotionalCelestialBodies(persona: PersonaProfile): ModelAssignment[] {
    const assignments: ModelAssignment[] = [];
    
    // Moon - represents emotional cycles and introspection
    if (persona.depression > 0.3 || persona.introversion_extraversion < 0.4) {
      assignments.push({
        modelPath: this.availableModels.get('moon')!,
        modelName: 'moon',
        category: 'celestial',
        significance: 0.7 + (persona.depression * 0.3),
        symbolism: 'Your emotional tides and cycles of reflection',
        position_priority: 'inner_orbit',
        animation_style: persona.depression > 0.6 ? 'gentle' : 'stable',
        emotional_resonance: ['introspection', 'emotional_cycles', 'solitude'],
        therapeutic_meaning: 'Like the moon affects tides, your emotions have natural cycles. This represents your capacity for deep reflection and emotional awareness.'
      });
    }
    
    // Astronaut - represents human connection and exploration
    if (persona.social_connection < 0.4 || persona.openness_to_experience > 0.7) {
      const isLonely = persona.social_connection < 0.4;
      assignments.push({
        modelPath: this.availableModels.get('astronaut')!,
        modelName: 'astronaut',
        category: 'celestial',
        significance: isLonely ? 0.8 : 0.6,
        symbolism: isLonely ? 'Your search for connection in the vastness' : 'Your adventurous spirit exploring new frontiers',
        position_priority: isLonely ? 'distant' : 'outer_orbit',
        animation_style: isLonely ? 'gentle' : 'dynamic',
        emotional_resonance: isLonely ? ['loneliness', 'searching', 'hope'] : ['exploration', 'courage', 'discovery'],
        therapeutic_meaning: isLonely ? 
          'Even in isolation, you maintain your humanity and capacity for connection. You are not truly alone.' :
          'Your willingness to explore unknown territories of life and self. You are a pioneer of your own experience.'
      });
    }
    
    return assignments;
  }

  private assignJourneySpaceships(persona: PersonaProfile): ModelAssignment[] {
    const assignments: ModelAssignment[] = [];
    
    // Determine if person is in active transition/growth
    const in_transition = persona.life_phase === 'transitioning' || persona.life_phase === 'exploring';
    const has_goals = persona.primary_goals.length > 0;
    const career_growth = persona.career_satisfaction < 0.6; // Room for growth
    
    if (in_transition || has_goals || career_growth) {
      let shipChoice = 'space_shuttle';
      let symbolism = 'Your journey of growth and progress';
      let significance = 0.6;
      
      if (persona.confidence > 0.7 && persona.resilience > 0.6) {
        shipChoice = 'spaceship_1'; // Advanced ship for confident people
        symbolism = 'Your powerful drive toward your goals';
        significance = 0.8;
      } else if (persona.anxiety > 0.6) {
        shipChoice = 'spaceship_2'; // Smaller, more cautious ship
        symbolism = 'Your careful but determined progress forward';
        significance = 0.7;
      }
      
      assignments.push({
        modelPath: this.availableModels.get(shipChoice)!,
        modelName: shipChoice,
        category: 'spaceships',
        significance,
        symbolism,
        position_priority: 'inner_orbit',
        animation_style: persona.anxiety > 0.6 ? 'gentle' : 'dynamic',
        emotional_resonance: ['progress', 'journey', 'goals', 'movement'],
        therapeutic_meaning: 'This represents your capacity for change and growth. You are not stuck - you are traveling toward a better version of yourself.'
      });
    }
    
    return assignments;
  }

  private assignSupportStations(persona: PersonaProfile): ModelAssignment[] {
    const assignments: ModelAssignment[] = [];
    
    // Space Station - represents support systems and community
    if (persona.support_system_strength > 0.5 || persona.family_dynamics > 0.6) {
      assignments.push({
        modelPath: this.availableModels.get('space_station')!,
        modelName: 'space_station',
        category: 'stations',
        significance: 0.6 + (persona.support_system_strength * 0.3),
        symbolism: 'Your network of support and connection',
        position_priority: 'outer_orbit',
        animation_style: 'stable',
        emotional_resonance: ['support', 'community', 'stability', 'belonging'],
        therapeutic_meaning: 'This represents the people and systems that support you. You are part of a larger network of care and connection.'
      });
    }
    
    // Space Colony - represents building new life/community
    if (persona.life_phase === 'building' || (persona.relationship_health > 0.7 && persona.social_connection > 0.6)) {
      assignments.push({
        modelPath: this.availableModels.get('space_colony')!,
        modelName: 'space_colony',
        category: 'stations',
        significance: 0.7,
        symbolism: 'Your growing community and the life you\'re building',
        position_priority: 'outer_orbit',
        animation_style: 'gentle',
        emotional_resonance: ['building', 'community', 'growth', 'future'],
        therapeutic_meaning: 'This represents your ability to create and nurture community. You are not just surviving - you are building a meaningful life.'
      });
    }
    
    return assignments;
  }

  private assignSpecialContextModels(persona: PersonaProfile): ModelAssignment[] {
    const assignments: ModelAssignment[] = [];
    
    // "Need Some Space" model for people who need breathing room
    if (persona.anxiety > 0.7 || persona.financial_stress > 0.7 || (persona.introversion_extraversion < 0.3 && persona.social_connection < 0.4)) {
      assignments.push({
        modelPath: this.availableModels.get('need_space')!,
        modelName: 'need_space',
        category: 'celestial',
        significance: 0.8,
        symbolism: 'Your need for space and breathing room',
        position_priority: 'distant',
        animation_style: 'gentle',
        emotional_resonance: ['space', 'breathing_room', 'boundaries', 'self_care'],
        therapeutic_meaning: 'Sometimes we all need space to breathe and recharge. This represents your wisdom in recognizing when to step back and care for yourself.'
      });
    }
    
    return assignments;
  }

  private optimizeAssignments(assignments: ModelAssignment[]): ModelAssignment[] {
    // Sort by significance and limit to prevent overcrowding
    const sorted = assignments.sort((a, b) => b.significance - a.significance);
    
    // Ensure we have a good mix of categories
    const optimized: ModelAssignment[] = [];
    const categoryLimits = { planets: 1, celestial: 2, spaceships: 1, stations: 2 };
    const categoryCounts = { planets: 0, celestial: 0, spaceships: 0, stations: 0 };
    
    for (const assignment of sorted) {
      if (categoryCounts[assignment.category] < categoryLimits[assignment.category]) {
        optimized.push(assignment);
        categoryCounts[assignment.category]++;
      }
    }
    
    return optimized;
  }

  /**
   * Load a 3D model and return a promise with the loaded object
   */
  public async loadModel(modelPath: string): Promise<THREE.Group> {
    return new Promise((resolve, reject) => {
      this.modelLoader.load(
        modelPath,
        (gltf) => {
          const model = gltf.scene;
          model.traverse((child) => {
            if (child instanceof THREE.Mesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });
          resolve(model);
        },
        (progress) => {
          // Loading progress
        },
        (error) => {
          console.error('Error loading model:', modelPath, error);
          reject(error);
        }
      );
    });
  }

  /**
   * Generate sample personas for testing
   */
  public generateSamplePersonas(): PersonaProfile[] {
    return [
      {
        id: 'anxious_achiever',
        name: 'Alex - The Anxious Achiever',
        anxiety: 0.8,
        depression: 0.3,
        confidence: 0.6,
        creativity: 0.7,
        social_connection: 0.4,
        resilience: 0.5,
        career_satisfaction: 0.3,
        relationship_health: 0.5,
        family_dynamics: 0.6,
        physical_health: 0.4,
        financial_stress: 0.8,
        introversion_extraversion: 0.3,
        openness_to_experience: 0.8,
        conscientiousness: 0.9,
        agreeableness: 0.7,
        neuroticism: 0.8,
        age_group: 'young_adult',
        life_phase: 'building',
        primary_goals: ['reduce anxiety', 'improve work-life balance', 'build confidence'],
        trauma_history: false,
        support_system_strength: 0.6
      },
      {
        id: 'isolated_creative',
        name: 'Sam - The Isolated Creative',
        anxiety: 0.5,
        depression: 0.7,
        confidence: 0.3,
        creativity: 0.9,
        social_connection: 0.2,
        resilience: 0.4,
        career_satisfaction: 0.4,
        relationship_health: 0.2,
        family_dynamics: 0.3,
        physical_health: 0.5,
        financial_stress: 0.6,
        introversion_extraversion: 0.1,
        openness_to_experience: 0.9,
        conscientiousness: 0.4,
        agreeableness: 0.6,
        neuroticism: 0.7,
        age_group: 'adult',
        life_phase: 'exploring',
        primary_goals: ['connect with others', 'find purpose', 'overcome depression'],
        trauma_history: true,
        support_system_strength: 0.2
      },
      {
        id: 'balanced_builder',
        name: 'Jordan - The Balanced Builder',
        anxiety: 0.2,
        depression: 0.1,
        confidence: 0.8,
        creativity: 0.6,
        social_connection: 0.8,
        resilience: 0.9,
        career_satisfaction: 0.8,
        relationship_health: 0.9,
        family_dynamics: 0.8,
        physical_health: 0.7,
        financial_stress: 0.2,
        introversion_extraversion: 0.6,
        openness_to_experience: 0.7,
        conscientiousness: 0.8,
        agreeableness: 0.8,
        neuroticism: 0.2,
        age_group: 'adult',
        life_phase: 'building',
        primary_goals: ['maintain balance', 'help others', 'continue growing'],
        trauma_history: false,
        support_system_strength: 0.9
      }
    ];
  }
}