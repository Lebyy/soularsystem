export interface PersonaAnimation {
  type: 'orbit' | 'float' | 'pulse' | 'rotate' | 'spiral' | 'wave' | 'pendulum';
  speed: number;
  amplitude: number;
  phase: number;
}

export interface PersonaObject {
  id: string;
  name: string;
  type: 'planet' | 'star' | 'nebula' | 'asteroid' | 'moon' | 'comet';
  position: [number, number, number];
  color: string;
  size: number;
  description: string;
  personaAspect: string;
  animation: PersonaAnimation;
  aiGenerated: {
    symbolism: string;
    characteristics: string;
    journey: string;
  };
}

export interface UserModel {
  id: string;
  name: string;
  type: string;
  data: any;
  createdAt: string;
}

export class PersonaMapper {
  private static celestialTypes = [
    { type: 'planet', baseSize: 0.8, colors: ['#4A90E2', '#7B68EE', '#FF6B6B', '#4ECDC4', '#45B7D1'] },
    { type: 'star', baseSize: 1.2, colors: ['#FFD700', '#FFA500', '#FF4500', '#FFFF00', '#FF69B4'] },
    { type: 'nebula', baseSize: 2.0, colors: ['#9370DB', '#8A2BE2', '#4B0082', '#6A5ACD', '#7B68EE'] },
    { type: 'moon', baseSize: 0.4, colors: ['#C0C0C0', '#D3D3D3', '#F5F5F5', '#E6E6FA', '#DCDCDC'] },
    { type: 'asteroid', baseSize: 0.3, colors: ['#8B4513', '#A0522D', '#CD853F', '#D2691E', '#B8860B'] }
  ];

  static async generatePersonaObjects(userModels: UserModel[]): Promise<PersonaObject[]> {
    const objects: PersonaObject[] = [];
    const centerRadius = 15; // Keep objects within this radius from center
    
    for (let i = 0; i < userModels.length; i++) {
      const model = userModels[i];
      const celestialType = this.selectCelestialType(model);
      const position = this.generatePosition(i, userModels.length, centerRadius);
      
      const personaObject: PersonaObject = {
        id: `persona-${model.id}`,
        name: this.generateObjectName(model),
        type: celestialType.type as PersonaObject['type'],
        position,
        color: celestialType.colors[Math.floor(Math.random() * celestialType.colors.length)],
        size: celestialType.baseSize + Math.random() * 0.5,
        description: await this.generateDescription(model),
        personaAspect: this.extractPersonaAspect(model),
        animation: this.generateAnimation(i),
        aiGenerated: await this.generateAIInsights(model)
      };
      
      objects.push(personaObject);
    }
    
    return objects;
  }

  private static selectCelestialType(model: UserModel) {
    // AI logic to select appropriate celestial type based on model characteristics
    const modelType = model.type.toLowerCase();
    
    if (modelType.includes('core') || modelType.includes('main')) {
      return this.celestialTypes.find(t => t.type === 'star') || this.celestialTypes[0];
    } else if (modelType.includes('emotion') || modelType.includes('feeling')) {
      return this.celestialTypes.find(t => t.type === 'nebula') || this.celestialTypes[0];
    } else if (modelType.includes('skill') || modelType.includes('ability')) {
      return this.celestialTypes.find(t => t.type === 'planet') || this.celestialTypes[0];
    } else if (modelType.includes('memory') || modelType.includes('experience')) {
      return this.celestialTypes.find(t => t.type === 'moon') || this.celestialTypes[0];
    } else {
      return this.celestialTypes.find(t => t.type === 'asteroid') || this.celestialTypes[0];
    }
  }

  private static generatePosition(index: number, total: number, radius: number): [number, number, number] {
    // Create a much more spread out and visually appealing layout
    const patterns: (() => [number, number, number])[] = [
      // Spiral galaxy pattern
      () => {
        const spiralArms = 3;
        const armIndex = index % spiralArms;
        const positionInArm = Math.floor(index / spiralArms);
        const armAngle = (armIndex / spiralArms) * Math.PI * 2;
        const spiralAngle = armAngle + (positionInArm * 0.8);
        const distance = radius * 1.5 + (positionInArm * radius * 0.8);
        
        const x = Math.cos(spiralAngle) * distance;
        const z = Math.sin(spiralAngle) * distance;
        const y = (Math.random() - 0.5) * radius * 0.4;
        
        return [x, y, z] as [number, number, number];
      },
      
      // Layered rings pattern
      () => {
        const rings = Math.ceil(total / 4);
        const ringIndex = Math.floor(index / 4);
        const positionInRing = index % 4;
        const ringRadius = radius * 2.0 + (ringIndex * radius * 1.2);
        const angle = (positionInRing / 4) * Math.PI * 2 + (ringIndex * 0.5);
        
        const x = Math.cos(angle) * ringRadius;
        const z = Math.sin(angle) * ringRadius;
        const y = (ringIndex - rings/2) * radius * 0.2;
        
        return [x, y, z] as [number, number, number];
      },
      
      // Random scattered pattern
      () => {
        const angle = Math.random() * Math.PI * 2;
        const distance = radius * 1.8 + Math.random() * radius * 1.5;
        const height = (Math.random() - 0.5) * radius * 0.8;
        
        const x = Math.cos(angle) * distance;
        const z = Math.sin(angle) * distance;
        const y = height;
        
        return [x, y, z] as [number, number, number];
      }
    ];
    
    // Choose pattern based on total number of objects
    const patternIndex = total <= 4 ? 1 : total <= 8 ? 0 : 2;
    return patterns[patternIndex]();
  }

  private static generateObjectName(model: UserModel): string {
    const prefixes = ['Lumina', 'Astro', 'Cosmic', 'Stellar', 'Nebular', 'Celestial', 'Quantum', 'Ethereal'];
    const suffixes = ['Prime', 'Core', 'Nexus', 'Sphere', 'Realm', 'Domain', 'Essence', 'Matrix'];
    
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    
    return `${prefix} ${suffix}`;
  }

  private static async generateDescription(model: UserModel): Promise<string> {
    // Simulate AI-generated description based on model data
    const descriptions = [
      `A magnificent celestial body representing the essence of ${model.name}`,
      `This cosmic entity embodies the transformative power of ${model.type}`,
      `A radiant manifestation of personal growth and ${model.name} development`,
      `An ethereal presence that captures the spirit of ${model.type} evolution`,
      `A luminous beacon reflecting the journey through ${model.name} mastery`
    ];
    
    return descriptions[Math.floor(Math.random() * descriptions.length)];
  }

  private static extractPersonaAspect(model: UserModel): string {
    // Extract meaningful persona aspect from model
    const aspects = [
      'Inner Strength', 'Creative Expression', 'Emotional Intelligence', 
      'Analytical Mind', 'Spiritual Growth', 'Social Connection',
      'Leadership Qualities', 'Artistic Vision', 'Technical Mastery',
      'Empathetic Nature', 'Strategic Thinking', 'Intuitive Wisdom'
    ];
    
    return aspects[Math.floor(Math.random() * aspects.length)];
  }

  private static async generateAIInsights(model: UserModel) {
    try {
      // Use the existing OpenAI API route for generating insights
      const response = await fetch('/api/openai/generate-insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          systemPrompt: `You are a cosmic consciousness mapper for SolarSystem's universe visualization. Your role is to create profound, personalized descriptions for celestial objects that represent aspects of a person's inner universe.

          Create meaningful symbolism that connects the user's persona model to cosmic metaphors. Be poetic, insightful, and deeply personal.

          Return your response in this exact JSON format:
          {
            "symbolism": "A poetic description of what this celestial object symbolizes about the person",
            "characteristics": "The deeper meaning and significance of this aspect of their personality",
            "journey": "How this connects to their life journey, relationships, or personal growth"
          }`,
          userPrompt: `Generate cosmic insights for this persona model:
          
          Model Type: ${model.type}
          Model Name: ${model.name}
          Model Data: ${JSON.stringify(model.data)}
          
          Create a profound, personalized description that captures the essence of this aspect of their personality as a celestial object in their personal universe.`,
          temperature: 0.8
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate AI insights');
      }

      const data = await response.json();
      return data.insights;
    } catch (error) {
      console.error('Error generating AI insights:', error);
      
      // Fallback to existing personalized insights if OpenAI fails
      const insights = this.generatePersonalizedInsights(model);
      return insights;
    }
  }

  private static generatePersonalizedInsights(model: UserModel) {
    const modelType = model.type.toLowerCase();
    const modelName = model.name.toLowerCase();
    const traits = model.data?.traits || [];
    const emotions = model.data?.emotions || [];
    const preferences = model.data?.preferences || [];
    const style = model.data?.style || [];

    // Generate symbolism based on model type and data
    let symbolism = '';
    if (modelType.includes('core') || modelType.includes('identity')) {
      symbolism = `This radiant celestial core represents your fundamental essence - the ${traits.join(', ')} aspects that define who you are at your deepest level. It pulses with the energy of authentic self-expression and serves as the gravitational center of your personal universe.`;
    } else if (modelType.includes('emotion')) {
      symbolism = `This luminous emotional nebula embodies the ${emotions.join(', ')} energies that flow through your being. It represents the cosmic dance of feelings that color your experiences and guide your intuitive responses to the world around you.`;
    } else if (modelType.includes('cognitive') || modelType.includes('learning')) {
      symbolism = `This brilliant knowledge star symbolizes your unique learning constellation, where ${preferences.join(', ')} approaches illuminate your path to understanding. It represents the cosmic library of your mind and your infinite capacity for growth.`;
    } else if (modelType.includes('social') || modelType.includes('communication')) {
      symbolism = `This dynamic communication satellite reflects your ${style.join(', ')} interaction patterns that connect you to others across the social cosmos. It represents the bridges you build and the authentic voice you share with the universe.`;
    } else {
      symbolism = `This unique celestial manifestation embodies the essence of your ${model.name}, representing a vital aspect of your personal evolution and the distinctive energy signature you bring to the cosmic tapestry of existence.`;
    }

    // Generate characteristics
    const characteristics = `Characterized by its ${this.getRandomElement(['ethereal', 'radiant', 'dynamic', 'harmonious', 'transformative'])} energy signature, this object ${this.getRandomElement(['resonates', 'vibrates', 'pulses', 'flows'])} with the frequency of ${this.getRandomElement(['growth', 'wisdom', 'authenticity', 'connection', 'discovery'])}. Its cosmic influence ${this.getRandomElement(['amplifies', 'nurtures', 'guides', 'illuminates'])} your journey through the ${model.type.replace('_', ' ')} dimension of your being.`;

    // Generate journey
    const journey = `Your relationship with this aspect began as a ${this.getRandomElement(['gentle awakening', 'powerful revelation', 'gradual unfolding', 'transformative breakthrough'])} and has evolved into a ${this.getRandomElement(['deep understanding', 'masterful integration', 'harmonious balance', 'dynamic expression'])} of how ${model.name} ${this.getRandomElement(['shapes your reality', 'influences your choices', 'guides your path', 'enriches your experience'])}. This celestial companion continues to ${this.getRandomElement(['evolve with you', 'support your growth', 'illuminate new possibilities', 'deepen your wisdom'])}.`;

    return {
      symbolism,
      characteristics,
      journey
    };
  }

  private static getRandomElement(array: string[]): string {
    return array[Math.floor(Math.random() * array.length)];
  }

  static async updatePersonaObjects(existingObjects: PersonaObject[], newModels: UserModel[]): Promise<PersonaObject[]> {
    // Generate objects for new models only
    const newObjects = await this.generatePersonaObjects(newModels);
    
    // Reposition all objects to maintain harmony
    const allObjects = [...existingObjects, ...newObjects];
    return this.repositionObjects(allObjects);
  }

  private static generateAnimation(index: number): PersonaAnimation {
    const animationTypes = ['orbit', 'float', 'pulse', 'rotate', 'spiral', 'wave', 'pendulum'];
    const type = animationTypes[index % animationTypes.length] as PersonaAnimation['type'];
    
    // Create more varied and interesting animation parameters
    const animationConfigs = {
      orbit: {
        speed: 0.3 + Math.random() * 0.8,
        amplitude: 2 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2
      },
      float: {
        speed: 0.4 + Math.random() * 0.6,
        amplitude: 1.5 + Math.random() * 2.5,
        phase: Math.random() * Math.PI * 2
      },
      pulse: {
        speed: 0.8 + Math.random() * 1.2,
        amplitude: 0.3 + Math.random() * 0.7,
        phase: Math.random() * Math.PI * 2
      },
      rotate: {
        speed: 0.2 + Math.random() * 1.0,
        amplitude: 1,
        phase: Math.random() * Math.PI * 2
      },
      spiral: {
        speed: 0.5 + Math.random() * 0.8,
        amplitude: 2.5 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2
      },
      wave: {
        speed: 0.6 + Math.random() * 0.9,
        amplitude: 1.8 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2
      },
      pendulum: {
        speed: 0.4 + Math.random() * 0.7,
        amplitude: 2.2 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2
      }
    };
    
    const config = animationConfigs[type] || animationConfigs.float;
    
    return {
      type,
      speed: config.speed,
      amplitude: config.amplitude,
      phase: config.phase
    };
  }

  private static repositionObjects(objects: PersonaObject[]): PersonaObject[] {
    const centerRadius = 15;
    
    return objects.map((obj, index) => ({
      ...obj,
      position: this.generatePosition(index, objects.length, centerRadius),
      animation: this.generateAnimation(index)
    }));
  }
}

// Mock data for testing - replace with actual user models
export const mockUserModels: UserModel[] = [
  {
    id: '1',
    name: 'Core Identity',
    type: 'core_personality',
    data: { traits: ['creative', 'analytical', 'empathetic'] },
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Emotional Intelligence',
    type: 'emotional_model',
    data: { emotions: ['joy', 'curiosity', 'determination'] },
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Learning Style',
    type: 'cognitive_model',
    data: { preferences: ['visual', 'hands-on', 'collaborative'] },
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Communication Pattern',
    type: 'social_model',
    data: { style: ['direct', 'supportive', 'inspiring'] },
    createdAt: new Date().toISOString()
  }
];