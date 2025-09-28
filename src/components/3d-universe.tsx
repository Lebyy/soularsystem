'use client';

import React, { Suspense, useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { Galaxy, PersonaObject } from '@/types/galaxy';

// Enhanced Brain Model Component
function BrainModel({ 
  scale = 1, 
  position = [0, 0, 0], 
  visible = true,
  onLoaded 
}: { 
  scale?: number; 
  position?: [number, number, number]; 
  visible?: boolean;
  onLoaded?: () => void;
}) {
  const { scene } = useGLTF('/assets/3d/models/need_some_space.glb');
  const meshRef = useRef<THREE.Group>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (scene && !isLoaded) {
      setIsLoaded(true);
      onLoaded?.();
    }
  }, [scene, isLoaded, onLoaded]);

  useFrame((state) => {
    if (meshRef.current && visible) {
      // Gentle rotation for the brain
      meshRef.current.rotation.y += 0.005;
      
      // Gentle floating motion
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  if (!scene) return null;

  return (
    <group ref={meshRef} position={position} scale={scale} visible={visible}>
      <primitive object={scene.clone()} />
      {/* Add a subtle glow effect */}
      <pointLight position={[0, 0, 0]} intensity={0.5} color="#4fc3f7" distance={20} />
    </group>
  );
}

// Neural Connection Line Component
function NeuralConnectionLine({ 
  start, 
  end, 
  progress = 0, 
  color = "#4fc3f7",
  animated = true 
}: { 
  start: [number, number, number]; 
  end: [number, number, number]; 
  progress: number;
  color?: string;
  animated?: boolean;
}) {
  const lineRef = useRef<THREE.BufferGeometry>(null);
  const materialRef = useRef<THREE.LineBasicMaterial>(null);

  useFrame((state) => {
    if (materialRef.current && animated) {
      // Animated glow effect
      materialRef.current.opacity = 0.6 + Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });

  const points = useMemo(() => {
    const startVec = new THREE.Vector3(...start);
    const endVec = new THREE.Vector3(...end);
    const currentEnd = startVec.clone().lerp(endVec, progress);
    
    // Create a curved path
    const midPoint = startVec.clone().lerp(currentEnd, 0.5);
    midPoint.y += 2; // Add some curve height
    
    const curve = new THREE.QuadraticBezierCurve3(startVec, midPoint, currentEnd);
    return curve.getPoints(50);
  }, [start, end, progress]);

  return (
    <line>
      <bufferGeometry ref={lineRef}>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(points.flatMap(p => [p.x, p.y, p.z])), 3]}
          count={points.length}
          array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial ref={materialRef} color={color} transparent opacity={0.8} />
    </line>
  );
}

// Enhanced Cinematic Intro with Brain and AI Integration
function EnhancedCinematicIntro({ 
  onIntroComplete, 
  personaObjects,
  onVisibleObjectsChange,
  userPersonaData,
  callSessionData,
  modelDescriptions,
  setModelDescriptions
}: { 
  onIntroComplete: () => void;
  personaObjects: PersonaObject[];
  onVisibleObjectsChange: (count: number) => void;
  userPersonaData?: any;
  callSessionData?: any;
  modelDescriptions: Map<string, string>;
  setModelDescriptions: React.Dispatch<React.SetStateAction<Map<string, string>>>;
}) {
  const { camera } = useThree();
  const [introPhase, setIntroPhase] = useState<'welcome' | 'brain-reveal' | 'brain-description' | 'connecting' | 'complete'>('welcome');
  const [welcomeText, setWelcomeText] = useState('');
  const [brainVisible, setBrainVisible] = useState(false);
  const [brainDescription, setBrainDescription] = useState('');
  const [currentConnectionIndex, setCurrentConnectionIndex] = useState(-1);
  const [connectionProgress, setConnectionProgress] = useState(0);
  const [aiGeneratedText, setAiGeneratedText] = useState('');
  const [isGeneratingText, setIsGeneratingText] = useState(false);

  // Cache for AI descriptions to prevent redundant API calls
  const [descriptionCache, setDescriptionCache] = useState<Map<string, string>>(new Map());
  
  // Rate limiting: track last API call time
  const [lastApiCall, setLastApiCall] = useState(0);
  const API_CALL_COOLDOWN = 2000; // 2 seconds between calls

  // Prevent intro from running multiple times
  const [introStarted, setIntroStarted] = useState(false);
  
  // Track which objects are currently being processed to prevent duplicate calls
  const [processingObjects, setProcessingObjects] = useState<Set<number>>(new Set());

  // Refs to track animation state and prevent useEffect restarts
  const animationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isAnimatingRef = useRef(false);

  const welcomeMessage = "Welcome to Your Mind's Universe";
  const brainIntroText = "This is your brain - the center of your personal cosmos";

  // Generate AI-powered descriptions for each object (with caching and rate limiting)
  const generateAIDescription = async (personaObject: PersonaObject, index: number) => {
    // Prevent duplicate processing
    if (processingObjects.has(index)) {
      return;
    }
    
    // Check cache first
    const cacheKey = `${personaObject.name}-${personaObject.type}`;
    if (descriptionCache.has(cacheKey)) {
      const description = descriptionCache.get(cacheKey)!;
      setAiGeneratedText(description);
      setModelDescriptions(prev => new Map(prev.set(personaObject.id, description)));
      return;
    }
    
    // Mark as processing
    setProcessingObjects(prev => new Set(prev.add(index)));

    // Rate limiting check
    const now = Date.now();
    if (now - lastApiCall < API_CALL_COOLDOWN) {
      // Use fallback text if rate limited
      const fallbackText = `${personaObject.name}: A reflection of your inner ${personaObject.type.toLowerCase()}, representing growth and self-discovery.`;
      setAiGeneratedText(fallbackText);
      setDescriptionCache(prev => new Map(prev.set(cacheKey, fallbackText)));
      setModelDescriptions(prev => new Map(prev.set(personaObject.id, fallbackText)));
      // Clear processing state
      setProcessingObjects(prev => {
        const newSet = new Set(prev);
        newSet.delete(index);
        return newSet;
      });
      return;
    }

    setIsGeneratingText(true);
    setLastApiCall(now);
    
    try {
      // Get all model names for context
      const allModelNames = personaObjects.map(obj => `${obj.name} (${obj.type})`).join(', ');
      
      const response = await fetch('/api/openai/generate-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemPrompt: `You are an AI therapist creating short, meaningful descriptions for 3D models in a user's mental universe. Each model represents an aspect of their personality or psyche.

Available Models in Universe: ${allModelNames}

User Context:
${userPersonaData ? `
- Emotional State: ${userPersonaData.coreTraits?.emotionalState || 'exploring'}
- Primary Concerns: ${userPersonaData.coreTraits?.primaryConcerns?.join(', ') || 'self-discovery'}
- Strengths: ${userPersonaData.coreTraits?.strengths?.join(', ') || 'growing'}
- Recent Topics: ${userPersonaData.conversationContext?.lastTopics?.join(', ') || 'new journey'}
- Current Goals: ${userPersonaData.conversationContext?.currentGoals?.join(', ') || 'understanding self'}
` : 'New user beginning their journey of self-discovery'}

${callSessionData ? `
Recent Session Insights:
- Key Topics: ${callSessionData.postCallInsights?.keyTopicsDiscussed?.join(', ') || 'initial exploration'}
- Breakthroughs: ${callSessionData.postCallInsights?.emotionalBreakthroughs?.join(', ') || 'beginning awareness'}
- Progress: ${callSessionData.postCallInsights?.progressMade?.join(', ') || 'taking first steps'}
` : 'Beginning their therapeutic journey'}

Create a short, impactful description (1-2 sentences) that connects this specific model to the user's persona and journey. Make it personal and meaningful, but concise. The description should feel like it's revealing something about who they are. Please respond with valid JSON format.`,
          userPrompt: `Generate a persona-based description for "${personaObject.name}" (${personaObject.type}). This model represents: ${personaObject.aiGenerated?.symbolism || 'an aspect of their inner self'}. Focus on how this relates to their personal growth and identity.`
        })
      });

      if (response.ok) {
        const data = await response.json();
        const generatedText = data.content || `${personaObject.name}: A reflection of your inner ${personaObject.type.toLowerCase()}, representing growth and self-discovery.`;
        setAiGeneratedText(generatedText);
        setDescriptionCache(prev => new Map(prev.set(cacheKey, generatedText)));
        setModelDescriptions(prev => new Map(prev.set(personaObject.id, generatedText)));
      } else {
        const fallbackText = `${personaObject.name}: A reflection of your inner ${personaObject.type.toLowerCase()}, representing growth and self-discovery.`;
        setAiGeneratedText(fallbackText);
        setDescriptionCache(prev => new Map(prev.set(cacheKey, fallbackText)));
        setModelDescriptions(prev => new Map(prev.set(personaObject.id, fallbackText)));
      }
    } catch (error) {
      console.error('Error generating AI description:', error);
      const fallbackText = `${personaObject.name}: A reflection of your inner ${personaObject.type.toLowerCase()}, representing growth and self-discovery.`;
      setAiGeneratedText(fallbackText);
      setDescriptionCache(prev => new Map(prev.set(cacheKey, fallbackText)));
      setModelDescriptions(prev => new Map(prev.set(personaObject.id, fallbackText)));
    }
    
    setIsGeneratingText(false);
    // Clear processing state
    setProcessingObjects(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  // Typewriter effect for welcome message
  useEffect(() => {
    if (introPhase === 'welcome' && !introStarted) {
      setIntroStarted(true);
      let charIndex = 0;
      const typeWriter = () => {
        if (charIndex <= welcomeMessage.length) {
          setWelcomeText(welcomeMessage.substring(0, charIndex));
          charIndex++;
          setTimeout(typeWriter, 80);
        } else {
          setTimeout(() => {
            setIntroPhase('brain-reveal');
            setBrainVisible(true);
          }, 1500);
        }
      };
      typeWriter();
    }
  }, [introPhase, introStarted]);

  // Brain description phase
  useEffect(() => {
    if (introPhase === 'brain-reveal') {
      setTimeout(() => {
        setBrainDescription(brainIntroText);
        setTimeout(() => {
          setIntroPhase('brain-description');
        }, 2000);
      }, 1000);
    }
  }, [introPhase]);

  // Start connecting phase
  useEffect(() => {
    if (introPhase === 'brain-description') {
      setTimeout(() => {
        setIntroPhase('connecting');
        setCurrentConnectionIndex(0);
      }, 3000);
    }
  }, [introPhase]);

  // Connection animation and AI text generation
  useEffect(() => {
    if (introPhase === 'connecting' && currentConnectionIndex >= 0 && currentConnectionIndex < personaObjects.length && !isAnimatingRef.current) {
      isAnimatingRef.current = true;
      
      // Clear any existing interval
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
      }
      
      // Animate connection line
      const animateConnection = () => {
        setConnectionProgress(prev => {
          const newProgress = prev + 0.02;
          if (newProgress >= 1) {
            // Clear the interval
            if (animationIntervalRef.current) {
              clearInterval(animationIntervalRef.current);
              animationIntervalRef.current = null;
            }
            
            // Connection complete, generate AI description
            generateAIDescription(personaObjects[currentConnectionIndex], currentConnectionIndex);
            onVisibleObjectsChange(currentConnectionIndex + 1);
            
            // Move to next connection after delay
            setTimeout(() => {
              isAnimatingRef.current = false; // Reset animation flag
              if (currentConnectionIndex + 1 < personaObjects.length) {
                setCurrentConnectionIndex(prev => prev + 1);
                setConnectionProgress(0);
                setAiGeneratedText('');
              } else {
                // All connections complete
                setTimeout(() => {
                  setIntroPhase('complete');
                  onIntroComplete();
                }, 4000);
              }
            }, 5000); // Show AI text for 5 seconds
            
            return 1;
          }
          return newProgress;
        });
      };

      animationIntervalRef.current = setInterval(animateConnection, 50);
    }
    
    // Cleanup function
    return () => {
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
        animationIntervalRef.current = null;
      }
    };
  }, [introPhase, currentConnectionIndex, personaObjects.length]);

  // Cleanup animation refs when intro phase changes
  useEffect(() => {
    if (introPhase !== 'connecting') {
      if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
        animationIntervalRef.current = null;
      }
      isAnimatingRef.current = false;
    }
  }, [introPhase]);

  useFrame((state) => {
    const elapsedTime = state.clock.elapsedTime;
    
    switch (introPhase) {
      case 'welcome':
        camera.position.set(25, 15, 25);
        camera.lookAt(0, 0, 0);
        break;
        
      case 'brain-reveal':
      case 'brain-description':
        // Zoom in on the brain
        const targetPos = new THREE.Vector3(8, 5, 8);
        camera.position.lerp(targetPos, 0.02);
        camera.lookAt(0, 0, 0);
        break;
        
      case 'connecting':
        // Dynamic camera movement during connections
        if (currentConnectionIndex >= 0 && personaObjects[currentConnectionIndex]) {
          const objectPos = personaObjects[currentConnectionIndex].position || [0, 0, 0];
          const cameraTarget = new THREE.Vector3(
            objectPos[0] * 0.5 + 10,
            objectPos[1] * 0.5 + 8,
            objectPos[2] * 0.5 + 10
          );
          camera.position.lerp(cameraTarget, 0.01);
          
          const lookTarget = new THREE.Vector3(
            objectPos[0] * 0.3,
            objectPos[1] * 0.3,
            objectPos[2] * 0.3
          );
          camera.lookAt(lookTarget);
        }
        break;
    }
  });

  return (
    <>
      {/* Massive Brain Model */}
      <BrainModel 
        scale={15} // Make it massive
        position={[0, 0, 0]}
        visible={brainVisible}
      />
      
      {/* Neural Connections */}
      {introPhase === 'connecting' && currentConnectionIndex >= 0 && personaObjects[currentConnectionIndex] && (
        <NeuralConnectionLine
          start={[0, 0, 0]}
          end={personaObjects[currentConnectionIndex].position || [0, 0, 0]}
          progress={connectionProgress}
          color="#4fc3f7"
          animated={true}
        />
      )}
      
      {/* Welcome Text */}
      {introPhase === 'welcome' && (
        <Html center>
          <div className="text-center">
            <h1 className="text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              {welcomeText}
              <span className="animate-pulse">|</span>
            </h1>
            <p className="text-2xl text-blue-200 opacity-80">
              Where consciousness meets cosmos
            </p>
          </div>
        </Html>
      )}
      
      {/* Brain Description */}
      {(introPhase === 'brain-reveal' || introPhase === 'brain-description') && brainDescription && (
        <Html center>
          <div className="text-center bg-gradient-to-r from-blue-900/90 to-purple-900/90 p-8 rounded-xl border border-cyan-400/60 backdrop-blur-md shadow-2xl">
            <h2 className="text-4xl font-bold text-cyan-300 mb-4 tracking-wider">
              Your Neural Core
            </h2>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mb-4"></div>
            <p className="text-xl text-blue-200 leading-relaxed max-w-2xl">
              {brainDescription}
            </p>
          </div>
        </Html>
      )}
      
      {/* AI-Generated Connection Text */}
      {introPhase === 'connecting' && currentConnectionIndex >= 0 && personaObjects[currentConnectionIndex] && (
        <Html 
          position={[
            (personaObjects[currentConnectionIndex].position?.[0] || 0) + 5,
            (personaObjects[currentConnectionIndex].position?.[1] || 0) + 4,
            (personaObjects[currentConnectionIndex].position?.[2] || 0)
          ]}
          distanceFactor={8}
        >
          <div className="text-center bg-gradient-to-r from-purple-900/95 to-blue-900/95 p-6 rounded-xl border border-cyan-400/60 backdrop-blur-md shadow-2xl animate-fadeIn max-w-md">
            <h3 className="text-2xl font-bold text-cyan-300 mb-3 tracking-wider">
              {personaObjects[currentConnectionIndex]?.name}
            </h3>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent mb-3"></div>
            
            {isGeneratingText ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-cyan-400"></div>
                <span className="text-sm text-blue-200">Analyzing your psyche...</span>
              </div>
            ) : (
              <p className="text-sm text-blue-200 leading-relaxed">
                {aiGeneratedText}
              </p>
            )}
            
            <div className="mt-3 text-xs text-cyan-400 opacity-75">
              ◦ {personaObjects[currentConnectionIndex]?.type?.toUpperCase()} ◦
            </div>
          </div>
        </Html>
      )}
    </>
  );
}

// Floating Description Component
function FloatingDescription({ 
  position, 
  description, 
  visible = true 
}: { 
  position: [number, number, number]; 
  description: string; 
  visible?: boolean;
}) {
  if (!visible || !description) return null;

  return (
    <Html
      position={[position[0], position[1] + 2, position[2]]}
      center
      distanceFactor={8}
      occlude
    >
      <div className="bg-black/80 backdrop-blur-sm border border-cyan-400/50 rounded-lg p-3 max-w-xs shadow-lg">
        <div className="text-cyan-300 text-sm font-medium leading-relaxed">
          {description}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-lg pointer-events-none" />
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-lg blur-sm pointer-events-none" />
      </div>
    </Html>
  );
}

// Persona Object Component
function PersonaObjectMeshWithReveal({ 
  personaObject, 
  onClick,
  visible = true,
  description
}: { 
  personaObject: PersonaObject;
  onClick?: (object: PersonaObject) => void;
  visible?: boolean;
  description?: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { scene } = useGLTF(getModelPath(personaObject));

  function getModelPath(personaObject: PersonaObject): string {
    switch (personaObject.type) {
      case 'planet':
        const planetModels = [
          '/assets/3d/models/planets/Planet (1).glb',
          '/assets/3d/models/planets/Planet (2).glb',
          '/assets/3d/models/planets/Planet (3).glb',
          '/assets/3d/models/planets/Planet (4).glb'
        ];
        return planetModels[Math.floor(Math.abs((personaObject.position?.[0] || 0) * 1000) % planetModels.length)];
      case 'star':
        return '/assets/3d/models/celestial/Astronaut.glb';
      case 'nebula':
        return '/assets/3d/models/celestial/Astronaut.glb';
      default:
        return '/assets/3d/models/planets/Planet (1).glb';
    }
  }

  useFrame((state) => {
    if (meshRef.current && visible) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y = (personaObject.position?.[1] || 0) + Math.sin(state.clock.elapsedTime + (personaObject.position?.[0] || 0)) * 0.1;
    }
  });

  if (!scene || !visible) return null;

  const safeColor = personaObject.color || '#ffffff';

  return (
    <group 
      position={personaObject.position || [0, 0, 0]}
      onClick={() => onClick?.(personaObject)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <mesh ref={meshRef} scale={personaObject.size || 1}>
        <primitive object={scene.clone()} />
        <meshStandardMaterial 
          color={safeColor}
          emissive={new THREE.Color(safeColor).multiplyScalar(0.1)}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
      
      {/* Floating label */}
      {hovered && personaObject.name && (
        <Html distanceFactor={10} position={[0, 2, 0]}>
          <span style={{ 
            backgroundColor: 'rgba(0,0,0,0.8)', 
            color: 'white', 
            padding: '4px 8px', 
            borderRadius: '4px', 
            fontSize: '12px',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            display: 'block'
          }}>
            {personaObject.name}
          </span>
        </Html>
      )}
      
      {/* AI Description */}
      {description && (
        <FloatingDescription
          position={[0, 0, 0]}
          description={description}
          visible={visible}
        />
      )}
    </group>
  );
}

// Star Field Component
function StarField({ count = 1000 }: { count?: number }) {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200;
    }
    return positions;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[points, 3]}
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.5} color="#ffffff" />
    </points>
  );
}

// Galaxy Core Component
function GalaxyCore({ galaxy }: { galaxy: Galaxy }) {
  return (
    <group>
      {/* Central core */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial 
          color="#4fc3f7" 
          emissive="#4fc3f7" 
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Orbital rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[8, 0.1, 16, 100]} />
        <meshBasicMaterial color="#4fc3f7" transparent opacity={0.3} />
      </mesh>
      
      <mesh rotation={[Math.PI / 2, 0, Math.PI / 4]}>
        <torusGeometry args={[12, 0.1, 16, 100]} />
        <meshBasicMaterial color="#9c27b0" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

// Main Universe3D Component
export default function Universe3D({ 
  galaxy, 
  onPersonaClick,
  userPersonaData,
  callSessionData 
}: { 
  galaxy: Galaxy; 
  onPersonaClick?: (persona: PersonaObject) => void;
  userPersonaData?: any;
  callSessionData?: any;
}) {
  const [showIntro, setShowIntro] = useState(true);
  const [visibleObjectsCount, setVisibleObjectsCount] = useState(0);
  
  // Store AI descriptions for each model
  const [modelDescriptions, setModelDescriptions] = useState<Map<string, string>>(new Map());

  // Safety check for galaxy prop
  if (!galaxy) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-sm opacity-75">Loading your universe...</p>
        </div>
      </div>
    );
  }

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setVisibleObjectsCount(galaxy.personaObjects?.length || galaxy.celestialBodies?.length || 0);
  }, [galaxy.personaObjects?.length, galaxy.celestialBodies?.length]);

  const handleVisibleObjectsChange = useCallback((count: number) => {
    setVisibleObjectsCount(count);
  }, []);

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      <Canvas
        camera={{ 
          position: [25, 15, 25], 
          fov: 75,
          near: 0.1,
          far: 1000
        }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <Suspense fallback={null}>
          {/* Enhanced lighting setup */}
          <ambientLight intensity={0.8} color="#ffffff" />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1.5} 
            color="#ffffff"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <directionalLight 
            position={[-10, 10, -5]} 
            intensity={1.2} 
            color="#4fc3f7"
          />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#9c27b0" />
          <pointLight position={[10, -10, 10]} intensity={0.8} color="#00bcd4" />
          <spotLight 
            position={[0, 20, 0]} 
            intensity={1.0} 
            angle={Math.PI / 4}
            penumbra={0.5}
            color="#ffffff"
            castShadow
          />

          {/* Enhanced Intro Sequence */}
          {showIntro ? (
            <EnhancedCinematicIntro 
              onIntroComplete={handleIntroComplete}
              personaObjects={galaxy.personaObjects || galaxy.celestialBodies || []}
              onVisibleObjectsChange={handleVisibleObjectsChange}
              userPersonaData={userPersonaData}
              callSessionData={callSessionData}
              modelDescriptions={modelDescriptions}
              setModelDescriptions={setModelDescriptions}
            />
          ) : (
            <>
              {/* Main Galaxy Content */}
              <GalaxyCore galaxy={galaxy} />
              
              {/* Persona Objects */}
              {(galaxy.personaObjects || galaxy.celestialBodies || []).map((personaObject, index) => (
                <PersonaObjectMeshWithReveal
                  key={personaObject.id}
                  personaObject={personaObject}
                  onClick={() => onPersonaClick?.(personaObject)}
                  visible={index < visibleObjectsCount}
                  description={modelDescriptions.get(personaObject.id)}
                />
              ))}
              
              {/* Enhanced Particle Systems */}
              <StarField count={2000} />
              
              {/* Interactive Controls */}
              <OrbitControls 
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={5}
                maxDistance={100}
                autoRotate={false}
                autoRotateSpeed={0.5}
              />
            </>
          )}

          {/* Always show intro sequence during intro */}
          {showIntro && (
            <>
              {/* Show limited objects during intro */}
              {(galaxy.personaObjects || galaxy.celestialBodies || []).slice(0, visibleObjectsCount).map((personaObject, index) => (
                <PersonaObjectMeshWithReveal
                  key={personaObject.id}
                  personaObject={personaObject}
                  onClick={() => onPersonaClick?.(personaObject)}
                  visible={true}
                />
              ))}
              
              {/* Basic particle systems during intro */}
              <StarField count={1000} />
              
              {/* Limited controls during intro */}
              <OrbitControls 
                enablePan={false}
                enableZoom={false}
                enableRotate={false}
                autoRotate={false}
              />
            </>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}