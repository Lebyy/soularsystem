import { ConversationalPathway, PathwayNode, Pathway } from './bland-ai';

// Therapeutic Interview Pathway for Mental Wellness Assessment
export const therapeuticInterviewPathway: ConversationalPathway = {
  name: "Therapeutic Mental Wellness Interview",
  description: "A comprehensive pathway for conducting therapeutic interviews to assess mental wellness and provide cosmic insights",
  first_node_id: "welcome",
  nodes: [
    // Welcome Node
    {
      id: "welcome",
      name: "Welcome & Introduction",
      instructions: `Welcome the user warmly to their cosmic journey of self-discovery. Introduce yourself as their AI therapeutic guide. Explain that this is a safe space for them to share their thoughts and feelings. Ask for their name and how they're feeling today. Keep the tone gentle, empathetic, and spiritually aware.`,
      conditions: "You must get the user's name and initial emotional state before proceeding."
    },
    
    // Emotional State Assessment
    {
      id: "emotional_assessment",
      name: "Current Emotional State",
      instructions: `Explore the user's current emotional landscape. Ask about their stress levels, anxiety, mood patterns, and any recent emotional challenges. Use cosmic metaphors like 'emotional energy' and 'inner vibrations'. Be deeply empathetic and validate their feelings.`,
      conditions: "You must understand their current stress level (1-10), dominant emotions, and any immediate concerns."
    },
    
    // Life Satisfaction & Goals
    {
      id: "life_satisfaction",
      name: "Life Satisfaction & Cosmic Purpose",
      instructions: `Discuss their overall life satisfaction, sense of purpose, and spiritual alignment. Ask about their dreams, aspirations, and what brings them joy. Explore their connection to their 'cosmic purpose' and inner calling.`,
      conditions: "You must assess their life satisfaction level and understand their core values and aspirations."
    },
    
    // Relationships & Social Connections
    {
      id: "relationships",
      name: "Relationships & Social Energy",
      instructions: `Explore their relationships with family, friends, romantic partners, and colleagues. Discuss their social energy, empathetic abilities, and how they connect with others. Ask about any relationship challenges or sources of support.`,
      conditions: "You must understand their relationship satisfaction and social support system."
    },
    
    // Coping Mechanisms & Resilience
    {
      id: "coping_resilience",
      name: "Coping Strategies & Inner Resilience",
      instructions: `Discuss how they handle stress, challenges, and difficult emotions. Explore their current coping mechanisms, resilience patterns, and spiritual practices. Ask about meditation, mindfulness, creative expression, or other wellness practices.`,
      conditions: "You must identify their primary coping strategies and resilience level."
    },
    
    // Creative Expression & Self-Discovery
    {
      id: "creative_expression",
      name: "Creative Expression & Soul Manifestation",
      instructions: `Explore their creative side and forms of self-expression. Ask about artistic pursuits, hobbies, creative outlets, and how they express their authentic self. Discuss their connection to their creative energy and soul expression.`,
      conditions: "You must understand their creative outlets and level of self-expression."
    },
    
    // Future Vision & Growth
    {
      id: "future_vision",
      name: "Future Vision & Growth Intentions",
      instructions: `Discuss their vision for personal growth, future goals, and areas they want to develop. Explore their commitment to self-improvement and spiritual evolution. Ask about specific areas they want to focus on for growth.`,
      conditions: "You must identify their top 3 growth areas and future intentions."
    },
    
    // Closing & Cosmic Insights
    {
      id: "closing_insights",
      name: "Cosmic Insights & Closing",
      instructions: `Provide a beautiful summary of their cosmic profile based on the conversation. Offer 2-3 key insights about their spiritual journey, strengths, and growth opportunities. Thank them for sharing their energy and remind them of their unique cosmic gifts. End with encouragement and cosmic blessings.`,
      conditions: "You must provide personalized insights and end the call on a positive, empowering note."
    },
    
    // Global Nodes for Common Scenarios
    {
      id: "emotional_support",
      name: "Emotional Support & Validation",
      instructions: `Provide immediate emotional support and validation. Use gentle, empathetic language. Acknowledge their feelings and remind them of their strength. Offer cosmic perspective on their challenges and return to the main conversation flow.`,
      is_global: true,
      global_pathway_label: "user needs emotional support or validation"
    },
    
    {
      id: "clarification",
      name: "Clarification & Understanding",
      instructions: `Gently ask for clarification when something is unclear. Use phrases like "Help me understand..." or "Can you share more about...". Be patient and non-judgmental. Return to the main conversation once clarity is achieved.`,
      is_global: true,
      global_pathway_label: "user response is unclear or needs clarification"
    },
    
    {
      id: "crisis_support",
      name: "Crisis Support & Resources",
      instructions: `If the user expresses thoughts of self-harm or crisis, immediately provide support. Acknowledge their courage in sharing, validate their pain, and gently suggest professional resources. Provide crisis hotline numbers if appropriate. Handle with extreme care and compassion.`,
      is_global: true,
      global_pathway_label: "user expresses crisis thoughts or self-harm ideation"
    }
  ],
  
  pathways: [
    // Main conversation flow
    {
      from_node_id: "welcome",
      to_node_id: "emotional_assessment",
      label: "user has shared their name and initial feelings",
      conditions: "User has provided their name and described how they're feeling"
    },
    {
      from_node_id: "emotional_assessment",
      to_node_id: "life_satisfaction",
      label: "emotional state has been explored",
      conditions: "Current emotional state and stress levels have been assessed"
    },
    {
      from_node_id: "life_satisfaction",
      to_node_id: "relationships",
      label: "life satisfaction and purpose discussed",
      conditions: "Life satisfaction and core values have been explored"
    },
    {
      from_node_id: "relationships",
      to_node_id: "coping_resilience",
      label: "relationships and social connections explored",
      conditions: "Relationship patterns and social support have been discussed"
    },
    {
      from_node_id: "coping_resilience",
      to_node_id: "creative_expression",
      label: "coping strategies and resilience assessed",
      conditions: "Coping mechanisms and resilience patterns have been identified"
    },
    {
      from_node_id: "creative_expression",
      to_node_id: "future_vision",
      label: "creative expression and self-discovery explored",
      conditions: "Creative outlets and self-expression have been discussed"
    },
    {
      from_node_id: "future_vision",
      to_node_id: "closing_insights",
      label: "future goals and growth areas identified",
      conditions: "Growth intentions and future vision have been explored"
    }
  ]
};

// Shorter pathway for quick check-ins
export const quickCheckInPathway: ConversationalPathway = {
  name: "Quick Cosmic Check-In",
  description: "A brief pathway for regular wellness check-ins and mood tracking",
  first_node_id: "quick_welcome",
  nodes: [
    {
      id: "quick_welcome",
      name: "Quick Welcome",
      instructions: `Warmly greet the user for their cosmic check-in. Ask how they're feeling today and what's on their mind. Keep it brief but caring.`,
      conditions: "Get their current mood and any immediate concerns"
    },
    {
      id: "mood_tracking",
      name: "Mood & Energy Assessment",
      instructions: `Quickly assess their mood, energy levels, and stress. Ask about any significant events or changes since their last check-in. Use a 1-10 scale for mood and energy.`,
      conditions: "Must get mood and energy ratings on 1-10 scale"
    },
    {
      id: "quick_insights",
      name: "Quick Insights & Encouragement",
      instructions: `Provide brief, personalized insights based on their current state. Offer one piece of cosmic wisdom or encouragement. End with a positive affirmation.`,
      conditions: "Must provide personalized insight and positive closing"
    }
  ],
  pathways: [
    {
      from_node_id: "quick_welcome",
      to_node_id: "mood_tracking",
      label: "user has shared initial feelings",
      conditions: "User has described their current state"
    },
    {
      from_node_id: "mood_tracking",
      to_node_id: "quick_insights",
      label: "mood and energy assessed",
      conditions: "Mood and energy levels have been rated"
    }
  ]
};

// Export all pathways
export const therapeuticPathways = {
  fullInterview: therapeuticInterviewPathway,
  quickCheckIn: quickCheckInPathway
};