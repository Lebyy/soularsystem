import { ConversationalPathway, PathwayNode, Pathway } from './bland-ai';

// Deep Universe Building Pathway - Comprehensive Life Mapping
export const deepUniverseBuildingPathway: ConversationalPathway = {
  name: "Deep Universe Building - Complete Life Mapping",
  description: "An extremely comprehensive pathway that builds a complete universe of the user by exploring every aspect of their life in detail",
  first_node_id: "universe_welcome",
  nodes: [
    // Welcome & Universe Building Introduction
    {
      id: "universe_welcome",
      name: "Universe Welcome & Introduction",
      instructions: `Hey! Welcome to your universe building session. I'm genuinely excited to get to know you - like, really know you. Think of this as hanging out with a friend who's super curious about your life story. No judgment here, just real talk. What's your name, and how are you feeling about sharing your world with me?`,
      conditions: "You must get the user's name and gauge their comfort level with deep sharing before proceeding."
    },

    // Core Identity & Self-Perception
    {
      id: "core_identity",
      name: "Core Identity & Self-Perception",
      instructions: `Alright, let's talk about you! What makes you... you? I'm curious about your personality - are you the funny one in your friend group? The responsible one? The wild card? What do you value most in life? And honestly, how do you see yourself versus how others probably see you? Don't hold back - I want the real picture.`,
      conditions: "You must understand their core values, self-perception, personality traits, and what they consider their defining characteristics."
    },

    // Family Deep Dive
    {
      id: "family_deep_dive",
      name: "Family Universe - Complete Family Mapping",
      instructions: `Let's talk family! Tell me about your people - parents, siblings, the whole crew. What are they like? Are you guys close or is it complicated? Any family traditions that are actually fun or just awkward? I want to know the real family dynamics - the good, the messy, all of it. Who shaped you the most growing up?`,
      conditions: "You must understand their family structure, key relationships, family dynamics, and how family influenced their development."
    },

    // Childhood & Formative Years
    {
      id: "childhood_formative",
      name: "Childhood Universe - Formative Years Deep Dive",
      instructions: `Time to go back! What was little you like? Where did you grow up? Any crazy childhood memories that still make you laugh or cringe? Tell me about your childhood friends, school drama, that one teacher who changed everything. What shaped you into who you are today?`,
      conditions: "You must understand their childhood environment, key experiences, and how it shaped who they are today."
    },

    // Romantic Relationships Deep Dive
    {
      id: "romantic_relationships",
      name: "Romantic Universe - Complete Relationship History",
      instructions: `Okay, let's get into the juicy stuff - your love life! Are you with someone? Single and loving it? Complicated? Tell me about your relationship history - the good ones, the disasters, the ones that taught you something. What's your type? What are you looking for, or are you done with all that for now?`,
      conditions: "You must understand their complete romantic history, current relationship dynamics, and relationship patterns."
    },

    // Friendships & Social Circle
    {
      id: "friendships_social",
      name: "Social Universe - Complete Friend Network",
      instructions: `Let's talk about your people! Who are your ride-or-dies? Tell me about your best friends - how'd you meet, what do you guys get up to? Are you the type who has a huge friend group or just a few close ones? Any social situations that make you want to hide under a rock?`,
      conditions: "You must understand their complete social network, friendship patterns, and social preferences."
    },

    // Career & Professional Life
    {
      id: "career_professional",
      name: "Professional Universe - Complete Career Mapping",
      instructions: `Work talk! What do you do for a living? Love it, hate it, or somewhere in between? Tell me about your career journey - any plot twists? Where do you see yourself going professionally? Are you climbing the ladder or thinking about jumping ship entirely?`,
      conditions: "You must understand their complete career history, current work situation, and professional aspirations."
    },

    // Daily Life & Routines
    {
      id: "daily_life_routines",
      name: "Daily Universe - Complete Life Patterns",
      instructions: `What's a typical day like for you? Are you a morning person or night owl? What do you do for fun? Any hobbies you're obsessed with? How's your relationship with exercise and food? Tell me about your daily rhythm - the good habits and the not-so-good ones!`,
      conditions: "You must understand their complete daily patterns, routines, and lifestyle preferences."
    },

    // Health & Wellness Deep Dive
    {
      id: "health_wellness",
      name: "Health Universe - Complete Wellness Mapping",
      instructions: `Let's talk health - physical and mental. How are you taking care of yourself these days? Any health stuff you're dealing with? Have you done therapy before? What works for you when it comes to feeling good? No judgment here, just want to understand your wellness journey.`,
      conditions: "You must understand their complete health and wellness picture, including physical and mental health."
    },

    // Fears, Dreams & Inner World
    {
      id: "fears_dreams_inner",
      name: "Inner Universe - Fears, Dreams & Deep Psychology",
      instructions: `Now for the deep stuff - what keeps you up at night? What are your biggest dreams? Any regrets that still bug you? What are you most grateful for? Do you have any spiritual beliefs or is that not your thing? What makes life meaningful for you?`,
      conditions: "You must understand their deep psychological landscape, fears, dreams, and inner world."
    },

    // Financial & Material World
    {
      id: "financial_material",
      name: "Material Universe - Complete Financial & Lifestyle Picture",
      instructions: `Let's talk money and stuff - how's your financial situation? Are you stressed about money or pretty comfortable? What do you spend on that others might think is crazy? What's your relationship with money like? Any big financial goals or dreams?`,
      conditions: "You must understand their complete financial picture and relationship with money and material possessions."
    },

    // Past Trauma & Healing Journey
    {
      id: "trauma_healing",
      name: "Healing Universe - Trauma & Growth Journey",
      instructions: `This might be heavy, but I want to understand your healing journey. What big challenges have you faced? How have you gotten through tough times? Who or what helps you when things get rough? Only share what feels okay to share.`,
      conditions: "You must understand their trauma history, healing journey, and current emotional landscape with sensitivity."
    },

    // Future Vision & Legacy
    {
      id: "future_legacy",
      name: "Future Universe - Complete Vision & Legacy",
      instructions: `Let's end on a good note - what are you excited about for the future? Any big dreams or goals? What's on your bucket list? How do you want to be remembered? What would make you feel like you really lived a good life?`,
      conditions: "You must understand their complete future vision, goals, and desired legacy."
    },

    // Universe Summary & Integration
    {
      id: "universe_integration",
      name: "Universe Integration & Complete Summary",
      instructions: `Provide a comprehensive summary of their complete universe. Reflect back all the key details you've learned about their family, relationships, career, daily life, inner world, fears, dreams, and future vision. Show them how all these pieces connect to create their unique universe. Ask if there's anything important you missed or they want to add. Thank them for sharing their complete self and explain how this deep understanding will help in future conversations.`,
      conditions: "You must provide a comprehensive summary that demonstrates you've captured their complete universe and ask for any missing pieces."
    },

    // Global Support Nodes
    {
      id: "emotional_support",
      name: "Emotional Support & Validation",
      instructions: `Hey, I can hear that this is tough for you. That takes real courage to share. You're stronger than you know, and whatever you're going through, it's valid. Take a breath with me. Want to keep talking about this or should we move on to something else?`,
      is_global: true,
      global_pathway_label: "user needs emotional support or validation"
    },
    
    {
      id: "clarification",
      name: "Clarification & Understanding",
      instructions: `I want to make sure I really get what you're saying. Can you help me understand that a bit more? No rush - just want to make sure I'm following your story properly.`,
      is_global: true,
      global_pathway_label: "user response is unclear or needs clarification"
    },
    
    {
      id: "crisis_support",
      name: "Crisis Support & Resources",
      instructions: `I'm really glad you trusted me with this. What you're feeling is so hard, and you're incredibly brave for sharing it. I care about you, but I think you need someone with more training than me right now. Can we talk about getting you some professional support? You don't have to go through this alone.`,
      is_global: true,
      global_pathway_label: "user expresses crisis thoughts or self-harm ideation"
    }
  ],
  
  pathways: [
    {
      from_node_id: "universe_welcome",
      to_node_id: "core_identity",
      label: "ready to begin universe building",
      conditions: "User has provided their name and confirmed readiness for comprehensive exploration"
    },
    {
      from_node_id: "core_identity",
      to_node_id: "family_deep_dive",
      label: "core identity explored",
      conditions: "Core values, self-perception, and defining characteristics have been discussed"
    },
    {
      from_node_id: "family_deep_dive",
      to_node_id: "childhood_formative",
      label: "family universe mapped",
      conditions: "Family members, relationships, and dynamics have been thoroughly explored"
    },
    {
      from_node_id: "childhood_formative",
      to_node_id: "romantic_relationships",
      label: "childhood and formative years explored",
      conditions: "Childhood experiences and formative events have been discussed in detail"
    },
    {
      from_node_id: "romantic_relationships",
      to_node_id: "friendships_social",
      label: "romantic history mapped",
      conditions: "Complete romantic relationship history and patterns have been explored"
    },
    {
      from_node_id: "friendships_social",
      to_node_id: "career_professional",
      label: "social universe mapped",
      conditions: "Complete friend network and social patterns have been discussed"
    },
    {
      from_node_id: "career_professional",
      to_node_id: "daily_life_routines",
      label: "professional universe explored",
      conditions: "Career history, current work, and professional goals have been thoroughly discussed"
    },
    {
      from_node_id: "daily_life_routines",
      to_node_id: "health_wellness",
      label: "daily patterns mapped",
      conditions: "Daily routines, lifestyle, and life patterns have been explored in detail"
    },
    {
      from_node_id: "health_wellness",
      to_node_id: "fears_dreams_inner",
      label: "health universe explored",
      conditions: "Complete health and wellness picture has been discussed"
    },
    {
      from_node_id: "fears_dreams_inner",
      to_node_id: "financial_material",
      label: "inner world explored",
      conditions: "Deep psychological landscape, fears, and dreams have been thoroughly explored"
    },
    {
      from_node_id: "financial_material",
      to_node_id: "trauma_healing",
      label: "material world mapped",
      conditions: "Financial situation and material world have been discussed"
    },
    {
      from_node_id: "trauma_healing",
      to_node_id: "future_legacy",
      label: "healing journey explored",
      conditions: "Trauma history and healing journey have been sensitively explored"
    },
    {
      from_node_id: "future_legacy",
      to_node_id: "universe_integration",
      label: "future vision mapped",
      conditions: "Complete future vision and legacy goals have been discussed"
    }
  ]
};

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