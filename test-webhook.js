const fetch = require('node-fetch');

async function testWebhook() {
  const testData = {
    call_id: "6e615b19-6bd4-4e81-9d99-7dadbdee4faf",
    status: "completed",
    to: "+18562031272",
    from: "+1234567890",
    call_length: 228,
    transcript: "Hello, welcome to your Deep Soul Journey with SoularSystem. How are you feeling today? Hi, thank you for calling. I have been feeling quite anxious lately about my job situation. I understand that work-related anxiety can be really challenging. Can you tell me more about what specifically is causing you to feel anxious? Well, I am worried about potential layoffs at my company, and I have been having trouble sleeping because of it. I see. Job insecurity can definitely impact our sleep and overall well-being. What coping strategies have you tried so far? I have been trying meditation, but it is not helping much. I also talked to my partner about it. That is good that you are reaching out for support. Meditation can take time to show effects. Have you considered other relaxation techniques like deep breathing exercises or progressive muscle relaxation? No, I have not tried those. Could you tell me more about them? Certainly. Deep breathing involves taking slow, deep breaths to activate your body relaxation response. Progressive muscle relaxation involves tensing and then relaxing different muscle groups. Both can help reduce anxiety and improve sleep. That sounds helpful. I will try those tonight. Is there anything else I can do to manage this anxiety? Yes, maintaining a regular sleep schedule, limiting caffeine, and perhaps journaling your thoughts before bed can also help. Remember, it is normal to feel anxious about job security, and you are taking positive steps by seeking support. Thank you, this has been really helpful. I feel a bit more hopeful now.",
    summary: "User discussed work-related anxiety and sleep issues. Provided coping strategies including breathing exercises and progressive muscle relaxation.",
    created_at: "2025-09-28T01:50:47.310Z",
    completed_at: "2025-09-28T01:54:38.904Z"
  };

  try {
    console.log('Testing webhook with sample data...');
    
    const response = await fetch('http://localhost:3000/api/webhook/bland-ai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    
    console.log('Response status:', response.status);
    console.log('Response body:', JSON.stringify(result, null, 2));
    
    if (response.ok) {
      console.log('✅ Webhook test successful!');
    } else {
      console.log('❌ Webhook test failed');
    }
  } catch (error) {
    console.error('Error testing webhook:', error);
  }
}

testWebhook();