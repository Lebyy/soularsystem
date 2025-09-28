import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CelestialObject } from './celestial-objects';

export interface ModelCache {
  [path: string]: THREE.Group;
}

export class ModelLoader {
  private loader: GLTFLoader;
  private cache: ModelCache = {};
  private loadingPromises: Map<string, Promise<THREE.Group>> = new Map();

  constructor() {
    this.loader = new GLTFLoader();
  }

  /**
   * Load a 3D model from the given path
   */
  async loadModel(modelPath: string): Promise<THREE.Group> {
    // Check cache first
    if (this.cache[modelPath]) {
      return this.cache[modelPath].clone();
    }

    // Check if already loading
    if (this.loadingPromises.has(modelPath)) {
      const cachedModel = await this.loadingPromises.get(modelPath)!;
      return cachedModel.clone();
    }

    // Start loading
    const loadingPromise = new Promise<THREE.Group>((resolve, reject) => {
      this.loader.load(
        modelPath,
        (gltf) => {
          const model = gltf.scene;
          
          // Normalize the model
          this.normalizeModel(model);
          
          // Cache the model
          this.cache[modelPath] = model;
          this.loadingPromises.delete(modelPath);
          
          resolve(model.clone());
        },
        (progress) => {
          console.log(`Loading ${modelPath}: ${(progress.loaded / progress.total * 100)}%`);
        },
        (error) => {
          console.error(`Error loading model ${modelPath}:`, error);
          this.loadingPromises.delete(modelPath);
          reject(error);
        }
      );
    });

    this.loadingPromises.set(modelPath, loadingPromise);
    return loadingPromise;
  }

  /**
   * Normalize model scale, position, and materials
   */
  private normalizeModel(model: THREE.Group): void {
    // Calculate bounding box
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    // Normalize scale to fit within a unit sphere
    const maxDimension = Math.max(size.x, size.y, size.z);
    const scale = 1 / maxDimension;
    model.scale.setScalar(scale);

    // Center the model
    model.position.sub(center.multiplyScalar(scale));

    // Enhance materials for space environment
    model.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        this.enhanceMaterial(child);
      }
    });
  }

  /**
   * Enhance materials for better space visualization
   */
  private enhanceMaterial(mesh: THREE.Mesh): void {
    if (mesh.material instanceof THREE.MeshStandardMaterial) {
      // Add some emissive glow for space objects
      const emissiveColor = new THREE.Color(0x111111);
      mesh.material.emissive.copy(emissiveColor);
      mesh.material.emissiveIntensity = 0.1;
      
      // Improve metalness and roughness for space objects
      mesh.material.metalness = Math.min(mesh.material.metalness + 0.2, 1);
      mesh.material.roughness = Math.max(mesh.material.roughness - 0.1, 0);
    }
  }

  /**
   * Create a mesh for a celestial object using its assigned model
   */
  async createCelestialMesh(celestialObject: CelestialObject): Promise<THREE.Group> {
    let model: THREE.Group;

    try {
      if (celestialObject.modelPath) {
        // Load the assigned 3D model
        model = await this.loadModel(celestialObject.modelPath);
      } else {
        // Fallback to procedural geometry
        model = this.createFallbackGeometry(celestialObject);
      }

      // Apply celestial object properties
      this.applyCelestialProperties(model, celestialObject);

      return model;
    } catch (error) {
      console.warn(`Failed to load model for ${celestialObject.id}, using fallback:`, error);
      model = this.createFallbackGeometry(celestialObject);
      this.applyCelestialProperties(model, celestialObject);
      return model;
    }
  }

  /**
   * Create fallback procedural geometry when model loading fails
   */
  private createFallbackGeometry(celestialObject: CelestialObject): THREE.Group {
    const group = new THREE.Group();
    let geometry: THREE.BufferGeometry;
    
    switch (celestialObject.type) {
      case 'planet':
        geometry = new THREE.SphereGeometry(1, 32, 32);
        break;
      case 'star':
        geometry = new THREE.SphereGeometry(1, 16, 16);
        break;
      case 'moon':
        geometry = new THREE.SphereGeometry(1, 24, 24);
        break;
      case 'asteroid':
        geometry = new THREE.DodecahedronGeometry(1, 1);
        break;
      case 'spaceship':
        geometry = new THREE.ConeGeometry(0.5, 2, 8);
        break;
      case 'station':
        geometry = new THREE.BoxGeometry(1, 1, 1);
        break;
      default:
        geometry = new THREE.SphereGeometry(1, 16, 16);
    }

    const baseColor = new THREE.Color(celestialObject.color);
    const emissiveColor = baseColor.clone().multiplyScalar(0.1);
    
    const material = new THREE.MeshStandardMaterial({
      color: baseColor,
      emissive: emissiveColor,
      metalness: 0.3,
      roughness: 0.7
    });

    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);

    return group;
  }

  /**
   * Apply celestial object properties to the loaded model
   */
  private applyCelestialProperties(model: THREE.Group, celestialObject: CelestialObject): void {
    // Set position
    model.position.copy(celestialObject.position);

    // Set scale based on size
    const scale = celestialObject.size / 10; // Normalize size
    model.scale.setScalar(scale);

    // Add user data for interaction
    model.userData = {
      celestialObject,
      id: celestialObject.id,
      type: celestialObject.type,
      clickable: celestialObject.interaction?.clickable || false
    };

    // Apply color tinting if specified
    if (celestialObject.color) {
      this.applyColorTint(model, celestialObject.color);
    }

    // Add glow effect for certain types
    if (['star', 'nebula'].includes(celestialObject.type)) {
      this.addGlowEffect(model, celestialObject.color);
    }
  }

  /**
   * Apply color tinting to the model
   */
  private applyColorTint(model: THREE.Group, color: string): void {
    const tintColor = new THREE.Color(color);
    
    model.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        if (child.material instanceof THREE.MeshStandardMaterial) {
          // Blend the original color with the tint
          child.material.color.multiply(tintColor);
          const emissiveColor = tintColor.clone().multiplyScalar(0.1);
          child.material.emissive.copy(emissiveColor);
        }
      }
    });
  }

  /**
   * Add glow effect for luminous objects
   */
  private addGlowEffect(model: THREE.Group, color: string): void {
    const glowColor = new THREE.Color(color);
    
    // Create a larger, transparent version for the glow
    const glowGeometry = new THREE.SphereGeometry(1.5, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: glowColor,
      transparent: true,
      opacity: 0.2,
      side: THREE.BackSide
    });
    
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    model.add(glowMesh);
  }

  /**
   * Get available model paths for a given type
   */
  getAvailableModels(type: string): string[] {
    const basePath = '/assets/3d/models';
    
    switch (type) {
      case 'planet':
        return [
          `${basePath}/planets/Planet.glb`,
          `${basePath}/planets/Planet (1).glb`,
          `${basePath}/planets/Planet (2).glb`,
          `${basePath}/planets/Planet (3).glb`,
          `${basePath}/planets/Planet (4).glb`
        ];
      case 'spaceship':
        return [
          `${basePath}/spaceships/Space Shuttle.glb`,
          `${basePath}/spaceships/Spaceship (1).glb`,
          `${basePath}/spaceships/spaceship.glb`
        ];
      case 'station':
        return [
          `${basePath}/stations/Space Colony 01.glb`,
          `${basePath}/stations/Wikiplanet Space Station (WSS).glb`
        ];
      case 'moon':
      case 'astronaut':
        return [
          `${basePath}/celestial/Moon.glb`,
          `${basePath}/celestial/Astronaut.glb`
        ];
      default:
        return [];
    }
  }

  /**
   * Clear the model cache
   */
  clearCache(): void {
    this.cache = {};
    this.loadingPromises.clear();
  }
}

// Export singleton instance
export const modelLoader = new ModelLoader();