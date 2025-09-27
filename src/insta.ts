// instagramFetch.ts
// --- Type Definitions for Instagram Graph API ---

interface Participant {
  id: string;
  email: string;
  name: string;
}

interface Conversation {
  id: string;
  participants: {
    data: Participant[];
  };
  senders: {
    data: Participant[];
  };
  updated_time: string;
}

interface ConversationsResponse {
  data: Conversation[];
  paging: {
    cursors: {
      before: string;
      after: string;
    };
  };
}

// --- Main Logic ---

const GRAPH_API_VERSION = "v17.0";
const GRAPH_API_BASE = `https://graph.facebook.com/${GRAPH_API_VERSION}`;

async function getConversations(): Promise<ConversationsResponse> {
  const accessToken = process.env.IG_PAGE_ACCESS_TOKEN;
  const igUserId = process.env.IG_USER_ID;

  if (!accessToken || !igUserId) {
    throw new Error(
      "Missing required environment variables: IG_PAGE_ACCESS_TOKEN and/or IG_USER_ID"
    );
  }

  const fields = "id,participants,senders,updated_time";
  const url = `${GRAPH_API_BASE}/${igUserId}/conversations?fields=${fields}&access_token=${accessToken}`;

  const response = await fetch(url);
  const data = (await response.json()) as any; // Cast to any to check for error object

  if (!response.ok) {
    const errorDetails = data.error ? JSON.stringify(data.error) : await response.text();
    throw new Error(`Graph API Error ${response.status}: ${errorDetails}`);
  }

  return data as ConversationsResponse;
}

async function main() {
  try {
    console.log("Fetching Instagram conversations...");
    const conversations = await getConversations();
    console.log(JSON.stringify(conversations, null, 2));
    console.log(`Successfully fetched ${conversations.data.length} conversations.`);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to fetch Instagram conversations:", error.message);
    } else {
      console.error("An unknown error occurred:", error);
    }
    process.exit(1);
  }
}

main();
