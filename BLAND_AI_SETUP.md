# Bland AI Setup Guide

This guide will walk you through setting up your Bland AI API key and testing the therapeutic pathway integration.

## Step 1: Get Your Bland AI API Key

1. **Visit Bland AI**: Go to [https://app.bland.ai](https://app.bland.ai)
2. **Sign Up/Login**: Create an account or log in to your existing account
3. **Navigate to API Keys**: 
   - Go to your dashboard
   - Look for "API Keys" or "Developer" section in the sidebar
   - Click on "API Keys"
4. **Create New API Key**:
   - Click "Create New Key" or similar button
   - Give it a descriptive name like "Therapeutic Pathways App"
   - Copy the generated API key (it will look like `sk_...`)

## Step 2: Add API Key to Your Environment

1. **Open your `.env.local` file** in the project root
2. **Add the Bland AI API key**:
   ```
   BLAND_AI_API_KEY=your_api_key_here
   ```
   Replace `your_api_key_here` with the actual API key you copied

3. **Save the file**

## Step 3: Restart Your Development Server

After adding the environment variable, restart your development server:

```bash
npm run dev
```

## Step 4: Test the Integration

### Option 1: Using the Dashboard UI

1. **Open your app** at `http://localhost:3000`
2. **Navigate to Dashboard** and log in
3. **Go to "Therapeutic Pathways" tab**
4. **Enter a test phone number** (use your own number for testing)
5. **Enter your name**
6. **Click either**:
   - "Deep Soul Journey" for a full therapeutic interview
   - "Cosmic Check-In" for a quick check-in call

### Option 2: Using API Directly

You can test the API endpoints directly:

#### Start a Pathway Call
```bash
curl -X POST http://localhost:3000/api/pathway-call \
  -H "Content-Type: application/json" \
  -d '{
    "phoneNumber": "+1234567890",
    "pathwayType": "quick",
    "userName": "Test User"
  }'
```

#### Check Call Status
```bash
curl "http://localhost:3000/api/pathway-call?callId=YOUR_CALL_ID"
```

## Step 5: Understanding the Pathways

### Deep Soul Journey (Full Interview)
- **Duration**: 15-20 minutes
- **Purpose**: Comprehensive therapeutic assessment
- **Features**:
  - Empathetic conversation style
  - Explores emotional state, recent challenges, and coping strategies
  - Provides personalized insights and recommendations
  - Gentle, supportive tone throughout

### Cosmic Check-In (Quick Check-In)
- **Duration**: 5-7 minutes
- **Purpose**: Brief wellness check and mood assessment
- **Features**:
  - Quick emotional temperature check
  - Identifies immediate concerns or stressors
  - Offers brief coping strategies or encouragement
  - Uplifting and energizing tone

## Troubleshooting

### Common Issues

1. **"Invalid API Key" Error**:
   - Double-check your API key in `.env.local`
   - Ensure there are no extra spaces or quotes
   - Restart your development server

2. **"Phone number validation failed"**:
   - Use proper format: `+1234567890` or `(123) 456-7890`
   - Include country code for international numbers

3. **Call not connecting**:
   - Verify your phone number is correct
   - Check that your Bland AI account has sufficient credits
   - Ensure your phone can receive calls

4. **Environment variable not loading**:
   - Restart your development server after adding `.env.local`
   - Check that the file is in the project root directory
   - Ensure the variable name is exactly `BLAND_AI_API_KEY`

### Testing Tips

- **Use your own phone number** for initial testing
- **Start with a "Cosmic Check-In"** (shorter duration)
- **Check the browser console** for any error messages
- **Monitor the call status** using the dashboard or API

## Next Steps

Once you have the basic integration working:

1. **Customize the pathways** in `src/lib/therapeutic-pathways.ts`
2. **Add more pathway types** for different therapeutic approaches
3. **Integrate with your user database** to store call history
4. **Add analytics** to track pathway effectiveness
5. **Implement follow-up scheduling** based on call outcomes

## Support

If you encounter issues:
- Check the [Bland AI Documentation](https://docs.bland.ai)
- Review the [TypeScript SDK](https://github.com/CINTELLILABS/bland-ai-typescript)
- Check your browser's developer console for errors
- Verify your API key has the necessary permissions

## Security Notes

- **Never commit your API key** to version control
- **Use environment variables** for all sensitive data
- **Rotate your API keys** regularly
- **Monitor usage** to detect any unauthorized access