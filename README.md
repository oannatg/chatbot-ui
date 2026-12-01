# AI Chatbot

A responsive, full-stack AI chatbot built with Next.js, TypeScript, and the OpenAI API. The application provides a conversational interface with persistent chat history, multiple conversations, and server-side safeguards designed to reduce API abuse and control usage costs.

## Live Demo

[Try AskAI](https://chatbot-ui-eight-red.vercel.app/)

## Features

### Chat Experience

- AI-generated responses powered by OpenAI's GPT-5 Nano model.
- Create, switch between, and delete conversations.
- Persistent conversation history using browser localStorage.
- Automatic restoration of the active conversation after a page refresh.
- Conversations displayed in reverse chronological order of creation.
- Conversation-specific loading states.
- Graceful error handling and user feedback.
- Responsive layout with a mobile-friendly sidebar.

### API Security & Reliability

- Server-side OpenAI integration with protected API credentials.
- Runtime request validation using TypeScript type guards.
- Stream-based request body size validation before JSON parsing.
- Distributed, IP-based rate limiting using Upstash Redis.
- Global daily request limiting to reduce excessive API usage.
- Configurable output token limits.
- Error handling for malformed requests, stream failures, Redis failures, and OpenAI API errors.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack framework and API routes |
| React | Component-based user interface |
| TypeScript | Static typing and type safety |
| Tailwind CSS | Responsive styling |
| shadcn/ui | Reusable UI components |
| OpenAI API | AI response generation |
| Upstash Redis | Distributed rate limiting |
| localStorage | Client-side conversation persistence |

## Architecture

The application separates UI components, conversation state management, API request validation, and external service integrations.

**Request lifecycle:**

1. The user submits a message through the chat interface.
2. The frontend sends the conversation history to the `/api/chat` endpoint.
3. The server checks the client's IP-based rate limit.
4. The request body is read with a strict size limit and parsed as JSON.
5. The conversation history is validated.
6. The global daily request limit is checked.
7. Validated messages are sent to the OpenAI API.
8. The generated response is returned to the frontend and persisted locally.

Redis is used exclusively for rate limiting. Conversation history is stored in the user's browser rather than in a server-side database.

## API Protection

| Protection | Configured limit |
|---|---|
| Per-IP rate limit | 10 requests per minute |
| Global rate limit | 200 requests per daily window |
| Maximum request body size | 256 KiB |
| Maximum messages per request | 50 |
| Maximum characters per message | 4,000 |
| Maximum output tokens | 2,000 |

These safeguards are designed to reduce resource abuse and excessive API consumption. They do not represent a guaranteed financial spending cap.

## Project Structure

```
chatbot-ui/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   ├── Chat.tsx
│   ├── ChatApp.tsx
│   ├── MessageBubble.tsx
│   ├── MessageInput.tsx
│   ├── MessageList.tsx
│   └── Sidebar.tsx
├── lib/
│   └── ratelimit.ts
├── types/
├── utils/
│   └── ai.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- An OpenAI API key
- An Upstash Redis database

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/oannatg/chatbot-ui.git
cd chatbot-ui
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and configure the following environment variables:

```dotenv
OPENAI_API_KEY=your_openai_api_key
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
```

Environment variables containing credentials must remain server-side and must never be committed to version control.

### Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Testing & Validation

The application has been manually tested in both development and local production environments.

Validated scenarios include:

- Conversation creation, switching, and deletion.
- Conversation persistence after page refresh.
- Responsive desktop and mobile layouts.
- Invalid request handling.
- Per-IP and global rate limit enforcement.
- Simulated OpenAI API failures.
- Loading state recovery after failed requests.
- Successful production compilation and TypeScript validation.

## Engineering Decisions

- **Client-side persistence:** localStorage provides a lightweight persistence mechanism without requiring user authentication or a dedicated conversation database.
- **Distributed rate limiting:** Redis provides shared rate limit counters across serverless application instances.
- **Defensive API design:** incoming requests are treated as untrusted data and validated before reaching external services.
- **Separation of concerns:** UI components, API handlers, rate limiting, and AI integrations are organized into separate modules.
- **Cost awareness:** request limits and output token constraints help reduce unnecessary API consumption.

## Future Improvements

- Streaming AI responses.
- Markdown and syntax-highlighted code rendering.
- User authentication and cloud-synced conversations.
- Conversation search.
- Automated unit and integration tests.
- Enhanced accessibility and observability.

## About This Project

This project was built as a hands-on exploration of modern full-stack development, combining frontend architecture, AI integration, serverless API design, security considerations, and responsive user experience.