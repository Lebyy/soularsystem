'use client';

import React from 'react';
import { CelestialObject } from '@/lib/celestial-objects';
import { X, Star, Moon, Zap, Heart, Brain, Users, Target, Sparkles } from 'lucide-react';

interface CelestialInfoPanelProps {
  celestialObject: CelestialObject | null;
  onClose: () => void;
  position: { x: number; y: number };
}

const getMoodIcon = (mood: string) => {
  switch (mood) {
    case 'positive': return <Heart className="w-5 h-5 text-green-400" />;
    case 'negative': return <Moon className="w-5 h-5 text-red-400" />;
    case 'energetic': return <Zap className="w-5 h-5 text-yellow-400" />;
    case 'calm': return <Star className="w-5 h-5 text-blue-400" />;
    case 'neutral': return <Brain className="w-5 h-5 text-purple-400" />;
    default: return <Sparkles className="w-5 h-5 text-gray-400" />;
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'star': return <Star className="w-6 h-6" />;
    case 'moon': return <Moon className="w-6 h-6" />;
    case 'planet': return <div className="w-6 h-6 rounded-full bg-blue-500" />;
    case 'spaceship': return <Zap className="w-6 h-6" />;
    case 'station': return <Target className="w-6 h-6" />;
    case 'nebula': return <Sparkles className="w-6 h-6" />;
    case 'asteroid': return <div className="w-6 h-6 bg-gray-500 transform rotate-45" />;
    default: return <Star className="w-6 h-6" />;
  }
};

export default function CelestialInfoPanel({ 
  celestialObject, 
  onClose, 
  position 
}: CelestialInfoPanelProps) {
  if (!celestialObject) return null;

  const { name, type, description, color, mood, characteristics, symbolism, therapeuticMeaning, emotionalResonance } = celestialObject;

  return (
    <div 
      className="fixed z-50 bg-black/90 backdrop-blur-md border border-gray-700 rounded-lg p-6 min-w-80 max-w-md shadow-2xl"
      style={{
        left: Math.min(position.x, window.innerWidth - 350),
        top: Math.min(position.y, window.innerHeight - 300),
        borderColor: color + '40'
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div style={{ color }} className="flex-shrink-0">
            {getTypeIcon(type)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{name}</h3>
            <p className="text-sm text-gray-300 capitalize">{type}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Mood Indicator */}
      <div className="flex items-center gap-2 mb-4 p-2 bg-gray-800/50 rounded-lg">
        {getMoodIcon(mood)}
        <span className="text-sm text-gray-300 capitalize">
          {mood} State
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm mb-4 leading-relaxed">
        {description}
      </p>

      {/* Characteristics */}
      <div className="space-y-2 mb-4">
        <h4 className="text-white font-semibold text-sm mb-2">Characteristics:</h4>
        {characteristics.map((characteristic: string, index: number) => (
          <div key={index} className="flex items-start gap-2">
            <div 
              className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
              style={{ backgroundColor: color }}
            />
            <span className="text-gray-300 text-sm capitalize">{characteristic}</span>
          </div>
        ))}
      </div>

      {/* Symbolism */}
      {symbolism && (
        <div className="mb-4 p-3 bg-gray-800/30 rounded-lg">
          <h4 className="text-white font-semibold text-sm mb-1">Symbolism:</h4>
          <p className="text-gray-300 text-xs">{symbolism}</p>
        </div>
      )}

      {/* Therapeutic Meaning */}
      {therapeuticMeaning && (
        <div className="mb-4 p-3 bg-blue-900/20 rounded-lg">
          <h4 className="text-blue-300 font-semibold text-sm mb-1">Therapeutic Insight:</h4>
          <p className="text-gray-300 text-xs">{therapeuticMeaning}</p>
        </div>
      )}

      {/* Emotional Resonance */}
      {emotionalResonance && emotionalResonance.length > 0 && (
        <div className="mb-4">
          <h4 className="text-white font-semibold text-sm mb-2">Emotional Resonance:</h4>
          <div className="flex flex-wrap gap-1">
            {emotionalResonance.map((emotion: string, index: number) => (
              <span 
                key={index}
                className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-full"
              >
                {emotion}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Object Info */}
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Type: {type}</span>
          <span>State: {celestialObject.personaState}</span>
        </div>
      </div>
    </div>
  );
}