export interface PersonaObject {
  id: string;
  name: string;
  type: 'planet' | 'star' | 'nebula' | 'asteroid' | 'moon' | 'comet';
  position: [number, number, number];
  color: string;
  size: number;
  description: string;
  personaAspect?: string;
  aiGenerated?: {
    symbolism: string;
    characteristics: string;
    journey: string;
  };
}

export interface Galaxy {
  name: string;
  description: string;
  theme: string;
  createdAt: string;
  lastUpdated: string;
  journeyCount: number;
  centerPersona?: PersonaObject;
  celestialBodies?: PersonaObject[];
  personaObjects?: PersonaObject[];
  connections?: Array<{
    from: string;
    to: string;
    strength: number;
    type: string;
  }>;
  insights?: {
    strengths: string[];
    growthAreas: string[];
    coreThemes?: string[];
    cosmicMessage?: string;
  };
  aiGenerated?: boolean;
}