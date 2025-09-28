import * as THREE from 'three';
import { CelestialObject } from './celestial-objects';

export interface PersonaRelationship {
  persona1: string;
  persona2: string;
  relationship: 'complementary' | 'conflicting' | 'neutral' | 'supportive';
  strength: number; // 0-1
}

export class AIPositioningSystem {
  private relationships: PersonaRelationship[] = [];
  
  constructor() {
    this.initializeRelationships();
  }

  private initializeRelationships() {
    // Define relationships between different persona states
    this.relationships = [
      // Complementary relationships (should be close)
      { persona1: 'depressive', persona2: 'energetic', relationship: 'complementary', strength: 0.8 },
      { persona1: 'anxious', persona2: 'calm', relationship: 'complementary', strength: 0.9 },
      { persona1: 'creative', persona2: 'focused', relationship: 'complementary', strength: 0.7 },
      { persona1: 'social', persona2: 'contemplative', relationship: 'complementary', strength: 0.6 },
      
      // Supportive relationships (should be moderately close)
      { persona1: 'calm', persona2: 'focused', relationship: 'supportive', strength: 0.7 },
      { persona1: 'creative', persona2: 'social', relationship: 'supportive', strength: 0.6 },
      { persona1: 'energetic', persona2: 'social', relationship: 'supportive', strength: 0.8 },
      { persona1: 'contemplative', persona2: 'focused', relationship: 'supportive', strength: 0.5 },
      
      // Conflicting relationships (should be farther apart)
      { persona1: 'anxious', persona2: 'energetic', relationship: 'conflicting', strength: 0.6 },
      { persona1: 'depressive', persona2: 'social', relationship: 'conflicting', strength: 0.5 },
      
      // Neutral relationships
      { persona1: 'creative', persona2: 'anxious', relationship: 'neutral', strength: 0.3 },
      { persona1: 'contemplative', persona2: 'depressive', relationship: 'neutral', strength: 0.4 },
    ];
  }

  /**
   * AI-powered positioning that considers emotional relationships
   */
  optimizePositions(objects: CelestialObject[]): CelestialObject[] {
    const optimizedObjects = [...objects];
    const iterations = 50;
    let learningRate = 0.1;

    for (let iter = 0; iter < iterations; iter++) {
      // Calculate forces between objects based on relationships
      const forces = this.calculateForces(optimizedObjects);
      
      // Apply forces to update positions
      optimizedObjects.forEach((obj, index) => {
        const force = forces[index];
        
        // Apply force with damping
        obj.position.add(force.multiplyScalar(learningRate));
        
        // Keep objects within reasonable bounds
        this.constrainPosition(obj);
      });
      
      // Reduce learning rate over time for stability
      if (iter > iterations * 0.7) {
        learningRate *= 0.95;
      }
    }

    return optimizedObjects;
  }

  private calculateForces(objects: CelestialObject[]): THREE.Vector3[] {
    const forces = objects.map(() => new THREE.Vector3());

    for (let i = 0; i < objects.length; i++) {
      for (let j = i + 1; j < objects.length; j++) {
        const obj1 = objects[i];
        const obj2 = objects[j];
        
        const relationship = this.getRelationship(obj1.personaState, obj2.personaState);
        const distance = obj1.position.distanceTo(obj2.position);
        
        // Calculate ideal distance based on relationship
        const idealDistance = this.getIdealDistance(relationship);
        
        // Calculate force direction
        const direction = new THREE.Vector3()
          .subVectors(obj2.position, obj1.position)
          .normalize();
        
        // Calculate force magnitude
        const forceMagnitude = this.calculateForceMagnitude(
          distance, 
          idealDistance, 
          relationship
        );
        
        // Apply forces (Newton's third law)
        const force = direction.clone().multiplyScalar(forceMagnitude);
        forces[i].add(force);
        forces[j].sub(force);
      }
    }

    return forces;
  }

  private getRelationship(persona1: string, persona2: string): PersonaRelationship | null {
    return this.relationships.find(rel => 
      (rel.persona1 === persona1 && rel.persona2 === persona2) ||
      (rel.persona1 === persona2 && rel.persona2 === persona1)
    ) || null;
  }

  private getIdealDistance(relationship: PersonaRelationship | null): number {
    if (!relationship) return 40; // Default distance for unknown relationships
    
    switch (relationship.relationship) {
      case 'complementary': return 20 - (relationship.strength * 10); // 10-20 units
      case 'supportive': return 25 - (relationship.strength * 5); // 20-25 units
      case 'conflicting': return 50 + (relationship.strength * 20); // 50-70 units
      case 'neutral': return 35; // 35 units
      default: return 40;
    }
  }

  private calculateForceMagnitude(
    currentDistance: number, 
    idealDistance: number, 
    relationship: PersonaRelationship | null
  ): number {
    const distanceDiff = currentDistance - idealDistance;
    const strength = relationship?.strength || 0.3;
    
    // Spring-like force: F = -k * x
    // Stronger relationships have stronger forces
    const springConstant = strength * 0.5;
    
    return -springConstant * distanceDiff;
  }

  private constrainPosition(object: CelestialObject) {
    const maxRadius = 100;
    const distance = object.position.length();
    
    if (distance > maxRadius) {
      object.position.normalize().multiplyScalar(maxRadius);
    }
    
    // Ensure minimum height variation
    if (Math.abs(object.position.y) < 5) {
      object.position.y = (Math.random() - 0.5) * 20;
    }
  }

  /**
   * Create clusters of related personas
   */
  createEmotionalClusters(objects: CelestialObject[]): CelestialObject[] {
    const clusters = this.identifyClusters(objects);
    const clusteredObjects = [...objects];

    clusters.forEach((cluster, clusterIndex) => {
      const clusterCenter = this.calculateClusterCenter(clusterIndex, clusters.length);
      
      cluster.forEach((objectIndex, positionInCluster) => {
        const obj = clusteredObjects[objectIndex];
        const localPosition = this.getLocalClusterPosition(
          positionInCluster, 
          cluster.length
        );
        
        obj.position.copy(clusterCenter.clone().add(localPosition));
      });
    });

    return clusteredObjects;
  }

  private identifyClusters(objects: CelestialObject[]): number[][] {
    const clusters: number[][] = [];
    const visited = new Set<number>();

    objects.forEach((obj, index) => {
      if (visited.has(index)) return;

      const cluster = [index];
      visited.add(index);

      // Find related objects
      objects.forEach((otherObj, otherIndex) => {
        if (visited.has(otherIndex)) return;

        const relationship = this.getRelationship(obj.personaState, otherObj.personaState);
        if (relationship && 
            (relationship.relationship === 'complementary' || 
             relationship.relationship === 'supportive') &&
            relationship.strength > 0.6) {
          cluster.push(otherIndex);
          visited.add(otherIndex);
        }
      });

      clusters.push(cluster);
    });

    return clusters;
  }

  private calculateClusterCenter(clusterIndex: number, totalClusters: number): THREE.Vector3 {
    const angle = (clusterIndex / totalClusters) * Math.PI * 2;
    const radius = 30 + (clusterIndex % 3) * 20; // Vary radius for visual interest
    
    return new THREE.Vector3(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 30, // Random height variation
      Math.sin(angle) * radius
    );
  }

  private getLocalClusterPosition(positionInCluster: number, clusterSize: number): THREE.Vector3 {
    if (clusterSize === 1) return new THREE.Vector3();

    const angle = (positionInCluster / clusterSize) * Math.PI * 2;
    const radius = 5 + Math.random() * 10; // Small local radius
    
    return new THREE.Vector3(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 10,
      Math.sin(angle) * radius
    );
  }

  /**
   * Animate positions over time for dynamic relationships
   */
  updateDynamicPositions(objects: CelestialObject[], deltaTime: number): void {
    const time = Date.now() * 0.001;

    objects.forEach((obj, index) => {
      // Add subtle breathing motion based on persona type
      const breathingIntensity = this.getBreathingIntensity(obj.personaState);
      const breathingOffset = Math.sin(time * breathingIntensity) * 2;
      
      // Apply breathing to Y position
      obj.position.y += breathingOffset * deltaTime;
      
      // Add orbital motion for social personas
      if (obj.personaState === 'social' || obj.personaState === 'energetic') {
        const orbitSpeed = obj.personaState === 'social' ? 0.5 : 0.3;
        const orbitRadius = 5;
        
        obj.position.x += Math.cos(time * orbitSpeed + index) * orbitRadius * deltaTime;
        obj.position.z += Math.sin(time * orbitSpeed + index) * orbitRadius * deltaTime;
      }
    });
  }

  private getBreathingIntensity(personaState: string): number {
    const intensities: Record<string, number> = {
      'anxious': 3.0,
      'energetic': 2.5,
      'creative': 2.0,
      'social': 1.8,
      'focused': 1.0,
      'calm': 0.8,
      'contemplative': 0.6,
      'depressive': 0.4
    };

    return intensities[personaState] || 1.0;
  }
}