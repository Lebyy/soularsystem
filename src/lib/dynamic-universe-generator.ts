import { CelestialBody, UniverseData, Connection } from './universe-mapper';

export interface PersonaData {
  id: string;
  type: 'food_cart' | 'street_vendor' | 'shop' | 'restaurant' | 'market' | 'cultural_site';
  name: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  characteristics: {
    cuisine?: string;
    specialties?: string[];
    atmosphere?: string;
    price_range?: 'budget' | 'moderate' | 'expensive';
    cultural_significance?: string;
  };
  metadata: {
    popularity: number; // 0-1
    authenticity: number; // 0-1
    accessibility: number; // 0-1
    community_impact: number; // 0-1
  };
}

export class DynamicUniverseGenerator {
  private static readonly OKLANE_COLORS = [
    '#FF6B35', // Spicy orange
    '#F7931E', // Turmeric yellow
    '#C5351B', // Chili red
    '#8FBC8F', // Mint green
    '#DDA0DD', // Lavender (for sweets)
    '#CD853F', // Cardamom brown
    '#FFD700', // Golden (for ghee/oil)
  ];

  private static readonly OKLANE_TYPES = [
    'food_planet', // Main food-focused planets
    'spice_moon', // Moons representing spices
    'flavor_asteroid', // Small asteroids for specific flavors
    'culture_nebula', // Nebulae representing cultural significance
  ];

  /**
   * Transform persona data into cosmic "oklanets" and other celestial bodies
   */
  static generateOklanetsFromPersonas(personas: PersonaData[]): UniverseData {
    const celestialBodies: CelestialBody[] = [];
    const connections: Connection[] = [];

    // Create central "Dhaka Hub" - the main star
    const centralHub: CelestialBody = {
      id: 'dhaka-hub',
      type: 'star',
      position: [0, 0, 0],
      scale: 3,
      color: '#FFD700',
      intensity: 1.0,
      metadata: {
        name: 'Dhaka Culinary Hub',
        description: 'The central star of Bengali street food culture, radiating flavors across the universe.',
        significance: 1.0,
      }
    };
    celestialBodies.push(centralHub);

    // Transform each persona into an "oklanet"
    personas.forEach((persona, index) => {
      const oklanet = this.createOklanetFromPersona(persona, index, personas.length);
      celestialBodies.push(oklanet);

      // Create connections based on similarity and proximity
      this.createPersonaConnections(persona, personas, celestialBodies, connections);

      // Add satellite objects (spice moons, flavor asteroids)
      const satellites = this.createSatelliteObjects(persona, oklanet, index);
      celestialBodies.push(...satellites);
    });

    // Create cultural nebulae for different cuisine types
    const nebulae = this.createCulturalNebulae(personas);
    celestialBodies.push(...nebulae);

    return {
      celestialBodies,
      connections,
      metadata: {
        personaId: 'oklanet-universe',
        name: 'Oklanet Universe',
        totalBodies: celestialBodies.length,
        totalConnections: connections.length,
      }
    };
  }

  private static createOklanetFromPersona(persona: PersonaData, index: number, total: number): CelestialBody {
    // Calculate orbital position
    const angle = (index / total) * Math.PI * 2;
    const distance = 8 + (persona.metadata.popularity * 5); // More popular = further out
    const height = (Math.random() - 0.5) * 4; // Some vertical variation

    const position: [number, number, number] = [
      Math.cos(angle) * distance,
      height,
      Math.sin(angle) * distance
    ];

    // Scale based on community impact and popularity
    const scale = 0.5 + (persona.metadata.community_impact * 1.5);

    // Color based on cuisine type and characteristics
    const color = this.getColorForPersona(persona);

    return {
      id: `oklanet-${persona.id}`,
      type: 'planet',
      position,
      scale,
      color,
      intensity: persona.metadata.popularity,
      metadata: {
        name: `Oklanet ${persona.name}`,
        description: this.generateOklanetDescription(persona),
        significance: persona.metadata.community_impact,
        traits: persona.characteristics.specialties,
      }
    };
  }

  private static createSatelliteObjects(persona: PersonaData, parentPlanet: CelestialBody, index: number): CelestialBody[] {
    const satellites: CelestialBody[] = [];

    // Create spice moons for food-related personas
    if (persona.type === 'food_cart' || persona.type === 'restaurant') {
      const specialties = persona.characteristics.specialties || [];
      
      specialties.slice(0, 3).forEach((specialty, spiceIndex) => {
        const moonAngle = (spiceIndex / 3) * Math.PI * 2;
        const moonDistance = 2 + Math.random();
        
        const moonPosition: [number, number, number] = [
          parentPlanet.position[0] + Math.cos(moonAngle) * moonDistance,
          parentPlanet.position[1] + (Math.random() - 0.5),
          parentPlanet.position[2] + Math.sin(moonAngle) * moonDistance
        ];

        satellites.push({
          id: `spice-moon-${persona.id}-${spiceIndex}`,
          type: 'moon',
          position: moonPosition,
          scale: 0.3,
          color: this.OKLANE_COLORS[spiceIndex % this.OKLANE_COLORS.length],
          intensity: 0.3,
          metadata: {
            name: `${specialty} Moon`,
            description: `A moon infused with the essence of ${specialty}`,
            significance: 0.2,
            traits: [specialty],
          }
        });
      });
    }

    return satellites;
  }

  private static createCulturalNebulae(personas: PersonaData[]): CelestialBody[] {
    const nebulae: CelestialBody[] = [];
    const cuisineTypes = new Set(personas.map(p => p.characteristics.cuisine).filter(Boolean));

    Array.from(cuisineTypes).forEach((cuisine, index) => {
      if (!cuisine) return;

      const angle = (index / cuisineTypes.size) * Math.PI * 2;
      const distance = 15 + Math.random() * 5;

      nebulae.push({
        id: `cultural-nebula-${cuisine.toLowerCase().replace(/\s+/g, '-')}`,
        type: 'nebula',
        position: [
          Math.cos(angle) * distance,
          (Math.random() - 0.5) * 8,
          Math.sin(angle) * distance
        ],
        scale: 4,
        color: this.OKLANE_COLORS[index % this.OKLANE_COLORS.length],
        intensity: 0.6,
        metadata: {
          name: `${cuisine} Nebula`,
          description: `A cosmic cloud representing the ${cuisine} culinary tradition`,
          significance: 0.8,
          traits: [cuisine],
        }
      });
    });

    return nebulae;
  }

  private static createPersonaConnections(
    persona: PersonaData, 
    allPersonas: PersonaData[], 
    celestialBodies: CelestialBody[], 
    connections: Connection[]
  ): void {
    // Find similar personas and create connections
    allPersonas.forEach(otherPersona => {
      if (persona.id === otherPersona.id) return;

      const similarity = this.calculatePersonaSimilarity(persona, otherPersona);
      
      if (similarity > 0.6) { // High similarity threshold
        const fromBody = celestialBodies.find(b => b.id === `oklanet-${persona.id}`);
        const toBody = celestialBodies.find(b => b.id === `oklanet-${otherPersona.id}`);

        if (fromBody && toBody) {
          connections.push({
            from: fromBody.id,
            to: toBody.id,
            strength: similarity,
            type: 'trait',
          });
        }
      }
    });
  }

  private static calculatePersonaSimilarity(persona1: PersonaData, persona2: PersonaData): number {
    let similarity = 0;

    // Type similarity
    if (persona1.type === persona2.type) similarity += 0.3;

    // Cuisine similarity
    if (persona1.characteristics.cuisine === persona2.characteristics.cuisine) similarity += 0.4;

    // Location proximity (simplified)
    const latDiff = Math.abs(persona1.location.lat - persona2.location.lat);
    const lngDiff = Math.abs(persona1.location.lng - persona2.location.lng);
    const locationSimilarity = Math.max(0, 1 - (latDiff + lngDiff) * 10);
    similarity += locationSimilarity * 0.3;

    return Math.min(1, similarity);
  }

  private static getColorForPersona(persona: PersonaData): string {
    // Color based on cuisine type and characteristics
    const cuisine = persona.characteristics.cuisine?.toLowerCase() || '';
    
    if (cuisine.includes('spicy') || cuisine.includes('hot')) return '#FF6B35';
    if (cuisine.includes('sweet') || cuisine.includes('dessert')) return '#DDA0DD';
    if (cuisine.includes('traditional') || cuisine.includes('authentic')) return '#C5351B';
    if (cuisine.includes('street') || cuisine.includes('fast')) return '#F7931E';
    
    // Default based on type
    switch (persona.type) {
      case 'food_cart': return '#FF6B35';
      case 'restaurant': return '#FFD700';
      case 'market': return '#8FBC8F';
      case 'cultural_site': return '#DDA0DD';
      default: return '#F7931E';
    }
  }

  private static generateOklanetDescription(persona: PersonaData): string {
    const baseDesc = `A cosmic embodiment of ${persona.name}, floating in the culinary universe.`;
    const specialties = persona.characteristics.specialties?.join(', ') || 'various delicacies';
    const atmosphere = persona.characteristics.atmosphere || 'vibrant energy';
    
    return `${baseDesc} This oklanet radiates the essence of ${specialties} and pulses with ${atmosphere}. ` +
           `Its gravitational pull attracts food lovers from across the galaxy.`;
  }

  private static getConnectionReason(persona1: PersonaData, persona2: PersonaData): string {
    if (persona1.characteristics.cuisine === persona2.characteristics.cuisine) {
      return `Both serve ${persona1.characteristics.cuisine} cuisine`;
    }
    if (persona1.type === persona2.type) {
      return `Both are ${persona1.type.replace('_', ' ')}s`;
    }
    return 'Cultural and culinary affinity';
  }

  /**
   * Generate sample persona data for demonstration
   */
  static generateSamplePersonas(): PersonaData[] {
    return [
      {
        id: 'fuchka-cart-1',
        type: 'food_cart',
        name: 'Rashid\'s Famous Fuchka',
        description: 'The most popular fuchka cart in Old Dhaka',
        location: { lat: 23.7104, lng: 90.4074 },
        characteristics: {
          cuisine: 'Bengali Street Food',
          specialties: ['Fuchka', 'Chotpoti', 'Jhalmuri'],
          atmosphere: 'bustling and energetic',
          price_range: 'budget',
          cultural_significance: 'Local landmark for 20+ years'
        },
        metadata: {
          popularity: 0.9,
          authenticity: 0.95,
          accessibility: 0.8,
          community_impact: 0.85
        }
      },
      {
        id: 'biryani-house-1',
        type: 'restaurant',
        name: 'Star Kabab & Restaurant',
        description: 'Legendary biryani house since 1950',
        location: { lat: 23.7104, lng: 90.4074 },
        characteristics: {
          cuisine: 'Mughlai Bengali',
          specialties: ['Kacchi Biryani', 'Beef Tehari', 'Borhani'],
          atmosphere: 'traditional and aromatic',
          price_range: 'moderate',
          cultural_significance: 'Heritage restaurant'
        },
        metadata: {
          popularity: 0.95,
          authenticity: 1.0,
          accessibility: 0.7,
          community_impact: 0.9
        }
      },
      {
        id: 'sweet-shop-1',
        type: 'shop',
        name: 'Mishti Mukh Sweets',
        description: 'Traditional Bengali sweets and desserts',
        location: { lat: 23.7204, lng: 90.4174 },
        characteristics: {
          cuisine: 'Bengali Sweets',
          specialties: ['Rasgulla', 'Sandesh', 'Mishti Doi'],
          atmosphere: 'sweet and welcoming',
          price_range: 'budget',
          cultural_significance: 'Festival celebrations hub'
        },
        metadata: {
          popularity: 0.8,
          authenticity: 0.9,
          accessibility: 0.9,
          community_impact: 0.7
        }
      }
    ];
  }
}