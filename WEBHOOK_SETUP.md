# Bland AI Webhook Setup Guide

## Overview
This guide explains how to configure Bland AI to send post-call data to your application for automatic conversation analysis and insight extraction.

## Webhook Endpoint
Your webhook endpoint is now available at:
```
https://your-domain.com/api/webhook/bland-ai
```

For local development:
```
http://localhost:3000/api/webhook/bland-ai
```

## Setting Up the Webhook in Bland AI

### Option 1: Through Bland AI Dashboard
1. Log into your [Bland AI Dashboard](https://app.bland.ai)
2. Navigate to **Settings** > **Webhooks**
3. Add a new webhook with:
   - **URL**: `https://your-domain.com/api/webhook/bland-ai`
   - **Events**: Select "Call Completed"
   - **Method**: POST

### Option 2: Through API (Programmatic Setup)
You can also set up webhooks programmatically when making calls:

```javascript
const callResponse = await blandAI.initiateCall({
  phoneNumber: "+1234567890",
  task: "Your therapeutic pathway task...",
  webhook: "https://your-domain.com/api/webhook/bland-ai"
});
```

## For Local Development (Using ngrok)

Since Bland AI needs to reach your webhook endpoint, you'll need to expose your local server:

1. **Install ngrok** (if not already installed):
   ```bash
   npm install -g ngrok
   # or
   brew install ngrok
   ```

2. **Start your development server**:
   ```bash
   npm run dev
   ```

3. **In a new terminal, expose your local server**:
   ```bash
   ngrok http 3000
   ```

4. **Copy the ngrok URL** (e.g., `https://abc123.ngrok.io`) and use it as your webhook URL:
   ```
   https://abc123.ngrok.io/api/webhook/bland-ai
   ```

## What the Webhook Does

When a call completes, Bland AI will send a POST request to your webhook with:

```json
{
  "call_id": "unique-call-id",
  "status": "completed",
  "to": "+1234567890",
  "from": "+1987654321",
  "call_length": 180,
  "recording_url": "https://...",
  "summary": "Brief call summary",
  "transcript": "Full conversation transcript",
  "created_at": "2024-01-01T12:00:00Z",
  "completed_at": "2024-01-01T12:03:00Z"
}
```

## Automatic Processing

Your webhook will automatically:

1. **Update call session** with duration, recording URL, and transcript
2. **Analyze conversation** using OpenAI to extract:
   - Key topics discussed
   - Emotional breakthroughs
   - Coping strategies shared
   - Urgent concerns
   - Progress made
   - Recommended next steps
3. **Update persona data** with new insights
4. **Store insights** in the database for dashboard display

## Testing the Webhook

### Test with Sample Data
You can test your webhook locally by sending a POST request:

```bash
curl -X POST http://localhost:3000/api/webhook/bland-ai \
  -H "Content-Type: application/json" \
  -d '{
    "call_id": "test-call-123",
    "status": "completed",
    "to": "+1234567890",
    "from": "+1987654321",
    "call_length": 180,
    "transcript": "Hello, I wanted to talk about feeling anxious lately. The conversation helped me realize I need better coping strategies.",
    "created_at": "2024-01-01T12:00:00Z",
    "completed_at": "2024-01-01T12:03:00Z"
  }'
```

### Verify Processing
Check your application logs to see:
- Webhook received confirmation
- Analysis completion
- Database updates

## Troubleshooting

### Common Issues

1. **Webhook not receiving data**:
   - Verify the URL is correct and accessible
   - Check that your server is running
   - Ensure ngrok is active (for local development)

2. **Analysis failing**:
   - Check OpenAI API key is set in environment variables
   - Verify transcript data is being received
   - Check application logs for error details

3. **Database not updating**:
   - Ensure MongoDB connection is working
   - Check that call session exists before webhook processing
   - Verify PersonaService methods are working correctly

### Logs to Monitor
- Webhook reception: `Received Bland AI webhook: {call_id}`
- Analysis completion: `Successfully processed call insights for: {call_id}`
- Errors: Any error messages in the console

## Security Considerations

For production:
1. **Validate webhook signatures** (if Bland AI provides them)
2. **Use HTTPS** for all webhook URLs
3. **Rate limiting** to prevent abuse
4. **Authentication** if needed

## Next Steps

After setting up the webhook:
1. Make a test call using your application
2. Check the dashboard to see if insights appear
3. Verify persona data is being updated
4. Monitor logs for any issues

The webhook will now automatically process all completed calls and extract meaningful insights for your users!