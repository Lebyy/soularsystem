'use client';

import { useState } from 'react';
import Universe3D from '@/components/3d-universe';
import { UniverseMapper, type CelestialBody, type UniverseData } from '@/lib/universe-mapper';

export default function UniversePage() {
  const [selectedBody, setSelectedBody] = useState<CelestialBody | null>(null);
  const [universeData, setUniverseData] = useState<UniverseData>(
    UniverseMapper.generateSampleUniverse()
  );

  const handleBodyClick = (body: CelestialBody) => {
    setSelectedBody(body);
  };

  const generateNewUniverse = () => {
    setUniverseData(UniverseMapper.generateSampleUniverse());
    setSelectedBody(null);
  };

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Minimal Header */}
      <div className="absolute top-0 right-0 z-10 p-4">
        <button
          onClick={generateNewUniverse}
          className="px-4 py-2 bg-blue-600/80 hover:bg-blue-700/80 rounded-lg transition-colors backdrop-blur-sm border border-blue-500/30"
        >
          Generate New Universe
        </button>
      </div>

      {/* 3D Universe */}
      <Universe3D 
        galaxy={{
          name: universeData.metadata?.name || 'Sample Universe',
          description: 'A sample cosmic universe for exploration',
          theme: 'Cosmic Exploration',
          createdAt: new Date().toISOString(),
          lastUpdated: new Date().toISOString(),
          journeyCount: 0,
          celestialBodies: universeData.celestialBodies?.map(body => ({
            id: body.id,
            name: body.metadata.name,
            type: body.type === 'blackhole' ? 'nebula' : body.type as 'star' | 'planet' | 'moon' | 'asteroid' | 'nebula' | 'comet',
            position: body.position,
            color: body.color,
            size: body.scale,
            description: body.metadata.description || '',
            personaAspect: body.metadata.description || ''
          })) || [],
          connections: universeData.connections || [],
          insights: {
            strengths: [],
            growthAreas: [],
            cosmicMessage: 'Explore your cosmic universe'
          }
        }}
        onPersonaClick={(persona) => handleBodyClick(persona as any)}
      />
    </div>
  );
}