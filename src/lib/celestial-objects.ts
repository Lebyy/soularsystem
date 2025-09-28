import * as THREE from 'three';
import { AIPositioningSystem } from './ai-positioning-system';
import { PersonaModelMapper, PersonaProfile, ModelAssignment } from './persona-model-mapper';

export interface CelestialObject {
  id: string;
  name: string;
  type: 'planet' | 'star' | 'moon' | 'asteroid' | 'nebula' | 'comet' | 'galaxy' | 'spaceship' | 'station' | 'astronaut';
  position: THREE.Vector3;
  color: string;
  size: number;
  description: string;
  mood: string;
  characteristics: string[];
  personaState: string; // Added for AI positioning system
  
  // New model-based properties
  modelPath?: string;
  modelAssignment?: ModelAssignment;
  significance: number;
  symbolism: string;
  therapeuticMeaning: string;
  emotionalResonance: string[];
  
  interaction?: {
    clickable: boolean;
    hoverEffect: boolean;
    infoPanel: boolean;
  };
  animation?: {
    type: 'rotate' | 'pulse' | 'orbit' | 'drift';
    speed: number;
    radius?: number;
  };
}

export const PERSONA_TO_CELESTIAL_MAPPING: Record<string, Partial<CelestialObject>> = {
  // Emotional States
  'depressive': {
    type: 'moon',
    name: 'Melancholy Moon',
    color: '#4A5568',
    description: 'A distant, shadowed moon representing introspective and melancholic states',
    mood: 'melancholic',
    characteristics: ['introspective', 'withdrawn', 'reflective'],
    personaState: 'depressive',
    significance: 0.7,
    symbolism: 'Emotional distance and introspection',
    therapeuticMeaning: 'Processing difficult emotions with patience',
    emotionalResonance: ['sadness', 'isolation', 'reflection'],
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  },
  'energetic': {
    type: 'star',
    name: 'Radiant Sun',
    color: '#F6AD55',
    description: 'A brilliant star radiating energy and vitality',
    mood: 'energetic',
    characteristics: ['radiant', 'dynamic', 'inspiring'],
    personaState: 'energetic',
    significance: 0.9,
    symbolism: 'Life force and vitality',
    therapeuticMeaning: 'Embracing your inner energy and enthusiasm',
    emotionalResonance: ['energy', 'enthusiasm', 'motivation'],
    animation: { type: 'pulse', speed: 2 },
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  },
  'anxious': {
    type: 'asteroid',
    name: 'Restless Asteroid',
    color: '#E53E3E',
    description: 'A rapidly moving asteroid representing nervous energy',
    mood: 'restless',
    characteristics: ['erratic', 'fast-moving', 'unpredictable'],
    personaState: 'anxious',
    significance: 0.8,
    symbolism: 'Racing thoughts and nervous energy',
    therapeuticMeaning: 'Learning to find stability amidst chaos',
    emotionalResonance: ['anxiety', 'worry', 'restlessness'],
    animation: { type: 'drift', speed: 3 },
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  },
  'calm': {
    type: 'planet',
    name: 'Serene Earth',
    color: '#38B2AC',
    description: 'A peaceful blue-green planet representing tranquility',
    mood: 'peaceful',
    characteristics: ['stable', 'balanced', 'harmonious'],
    personaState: 'calm',
    significance: 0.8,
    symbolism: 'Inner peace and balance',
    therapeuticMeaning: 'Finding your center and natural rhythm',
    emotionalResonance: ['tranquility', 'balance', 'stability'],
    animation: { type: 'rotate', speed: 0.5 },
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  },
  'creative': {
    type: 'nebula',
    name: 'Inspiration Nebula',
    color: '#9F7AEA',
    description: 'A swirling nebula of creative energy and imagination',
    mood: 'inspired',
    characteristics: ['imaginative', 'flowing', 'boundless'],
    personaState: 'creative',
    significance: 0.8,
    symbolism: 'Infinite creative potential',
    therapeuticMeaning: 'Embracing your artistic and innovative spirit',
    emotionalResonance: ['creativity', 'inspiration', 'flow'],
    animation: { type: 'pulse', speed: 1.5 },
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  },
  'focused': {
    type: 'station',
    name: 'Command Station',
    color: '#4299E1',
    description: 'A structured space station representing concentration and purpose',
    mood: 'concentrated',
    characteristics: ['structured', 'goal-oriented', 'productive'],
    personaState: 'focused',
    significance: 0.7,
    symbolism: 'Mental clarity and purpose',
    therapeuticMeaning: 'Channeling your focus for achievement',
    emotionalResonance: ['concentration', 'clarity', 'determination'],
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  },
  'social': {
    type: 'spaceship',
    name: 'Explorer Vessel',
    color: '#48BB78',
    description: 'A friendly spaceship ready for social adventures',
    mood: 'sociable',
    characteristics: ['communicative', 'engaging', 'expressive'],
    personaState: 'social',
    significance: 0.8,
    symbolism: 'Connection and exploration',
    therapeuticMeaning: 'Building meaningful relationships and connections',
    emotionalResonance: ['connection', 'communication', 'exploration'],
    animation: { type: 'orbit', speed: 1, radius: 50 },
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  },
  'contemplative': {
    type: 'planet',
    name: 'Wisdom Planet',
    color: '#805AD5',
    description: 'A mysterious purple planet for deep thinking',
    mood: 'reflective',
    characteristics: ['philosophical', 'introspective', 'wise'],
    personaState: 'contemplative',
    significance: 0.7,
    symbolism: 'Deep wisdom and understanding',
    therapeuticMeaning: 'Seeking meaning and deeper understanding',
    emotionalResonance: ['wisdom', 'reflection', 'understanding'],
    animation: { type: 'rotate', speed: 0.3 },
    interaction: { clickable: true, hoverEffect: true, infoPanel: true }
  }
};

export class CelestialObjectGenerator {
  private scene: THREE.Scene;
  private objects: CelestialObject[] = [];
  private raycaster: THREE.Raycaster;
  private mouse: THREE.Vector2;
  private aiPositioning: AIPositioningSystem;
  
  // Object count tracking for balanced distribution
  private objectCounts = {
    star: 0,
    planet: 0,
    moon: 0,
    spaceship: 0,
    station: 0,
    asteroid: 0,
    nebula: 0,
    comet: 0,
    galaxy: 0,
    astronaut: 0
  };

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.aiPositioning = new AIPositioningSystem();
  }

  generateObjectsFromPersonas(personas: string[]): CelestialObject[] {
    this.objects = [];
    const usedPositions: THREE.Vector3[] = [];

    personas.forEach((persona, index) => {
      const mapping = PERSONA_TO_CELESTIAL_MAPPING[persona];
      if (!mapping) return;

      // Generate a unique position that doesn't overlap with existing objects
      const position = this.generateUniquePosition(usedPositions, index);
      usedPositions.push(position);

      const celestialObject: CelestialObject = {
        id: `${persona}-${index}`,
        name: mapping.name || `${persona} Object`,
        type: mapping.type || 'planet',
        description: mapping.description || `Represents ${persona} state`,
        color: mapping.color || '#FFFFFF',
        size: this.getSizeForType(mapping.type || 'planet'),
        position,
        mood: mapping.mood || 'neutral',
        characteristics: mapping.characteristics || [],
        personaState: mapping.personaState || persona,
        modelPath: mapping.modelPath,
        modelAssignment: mapping.modelAssignment,
        significance: mapping.significance || 0.5,
        symbolism: mapping.symbolism || '',
        therapeuticMeaning: mapping.therapeuticMeaning || '',
        emotionalResonance: mapping.emotionalResonance || [],
        animation: mapping.animation,
        interaction: mapping.interaction || { clickable: true, hoverEffect: true, infoPanel: true }
      };

      this.objects.push(celestialObject);
    });

    // Apply AI positioning optimization
    this.objects = this.aiPositioning.optimizePositions(this.objects);
    
    // Optionally create emotional clusters for better organization
    this.objects = this.aiPositioning.createEmotionalClusters(this.objects);

    return this.objects;
  }

  private generateUniquePosition(usedPositions: THREE.Vector3[], index: number): THREE.Vector3 {
    const minDistance = 30;
    let attempts = 0;
    let position: THREE.Vector3;

    do {
      // Create positions in a spiral pattern around the center
      const angle = (index * 2.4) + (Math.random() * 0.5); // Golden angle for nice distribution
      const radius = 20 + (index * 15) + (Math.random() * 20);
      const height = (Math.random() - 0.5) * 40;

      position = new THREE.Vector3(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      );

      attempts++;
    } while (
      attempts < 50 && 
      usedPositions.some(used => used.distanceTo(position) < minDistance)
    );

    return position;
  }

  private getSizeForType(type: CelestialObject['type']): number {
    const sizes = {
      'star': 8,
      'planet': 6,
      'moon': 3,
      'spaceship': 4,
      'station': 5,
      'asteroid': 2,
      'nebula': 10,
      'comet': 2,
      'galaxy': 12,
      'astronaut': 3
    };
    return sizes[type] || 5;
  }

  createMeshForObject(object: CelestialObject): THREE.Mesh {
    let geometry: THREE.BufferGeometry;
    
    // Create different geometries based on object type
    switch (object.type) {
      case 'star':
        geometry = new THREE.SphereGeometry(object.size, 16, 16);
        break;
      case 'planet':
        geometry = new THREE.SphereGeometry(object.size, 20, 20);
        break;
      case 'moon':
        geometry = new THREE.SphereGeometry(object.size, 12, 12);
        break;
      case 'spaceship':
        geometry = new THREE.ConeGeometry(object.size * 0.5, object.size * 2, 8);
        break;
      case 'station':
        geometry = new THREE.BoxGeometry(object.size, object.size, object.size);
        break;
      case 'asteroid':
        geometry = new THREE.DodecahedronGeometry(object.size);
        break;
      case 'nebula':
        geometry = new THREE.SphereGeometry(object.size, 8, 8);
        break;
      default:
        geometry = new THREE.SphereGeometry(object.size, 16, 16);
    }

    const material = new THREE.MeshBasicMaterial({
      color: object.color,
      transparent: object.type === 'nebula',
      opacity: object.type === 'nebula' ? 0.6 : 1,
      wireframe: object.type === 'station'
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(object.position);
    
    // Rotation will be handled by animation system

    // Add user data for interaction
    mesh.userData = {
      celestialObject: object,
      isInteractive: true
    };

    return mesh;
  }

  animateObjects(deltaTime: number) {
    // Apply AI-powered dynamic positioning
    this.aiPositioning.updateDynamicPositions(this.objects, deltaTime);
    
    this.objects.forEach(object => {
      const mesh = this.scene.getObjectByName(object.id) as THREE.Mesh;
      if (!mesh) return;

      // Update mesh position from object position (after AI positioning)
      mesh.position.copy(object.position);

      // Apply specific animations
      if (object.animation) {
        switch (object.animation.type) {
          case 'rotate':
            mesh.rotation.y += object.animation.speed * deltaTime;
            break;
          case 'pulse':
            const scale = 1 + Math.sin(Date.now() * 0.001 * object.animation.speed) * 0.2;
            mesh.scale.setScalar(scale);
            break;
          case 'orbit':
            const time = Date.now() * 0.001 * object.animation.speed;
            const radius = object.animation.radius || 50;
            mesh.position.x = object.position.x + Math.cos(time) * radius;
            mesh.position.z = object.position.z + Math.sin(time) * radius;
            break;
          case 'drift':
            mesh.position.x += Math.sin(Date.now() * 0.001 * object.animation.speed) * 0.1;
            mesh.position.z += Math.cos(Date.now() * 0.001 * object.animation.speed) * 0.1;
            break;
        }
      }
    });
  }

  getObjectAtPosition(x: number, y: number, camera: THREE.Camera): CelestialObject | null {
    this.mouse.x = (x / window.innerWidth) * 2 - 1;
    this.mouse.y = -(y / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, camera);
    
    const interactiveObjects = this.scene.children.filter(
      child => child.userData.isInteractive
    );
    
    const intersects = this.raycaster.intersectObjects(interactiveObjects);
    
    if (intersects.length > 0) {
      return intersects[0].object.userData.celestialObject;
    }
    
    return null;
  }

  getObjects(): CelestialObject[] {
    return this.objects;
  }
}