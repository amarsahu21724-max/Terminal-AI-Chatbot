# Terminal AI Chatbot

A terminal-based AI chatbot built with Node.js that integrates both Groq and Gemini APIs. The application supports runtime model switching, automatic fallback between models, error handling, and an interactive command-line interface.

## Features

* Terminal-based chat interface
* Groq API integration
* Gemini API integration
* Runtime model switching
* Automatic fallback system
* Error handling
* Environment variable configuration
* Interactive CLI commands
* Clean project structure

## Project Structure

```text
project/
│
├── services/
│   ├── groq.js
│   └── gemini.js
│
├── utils/
│   └── fallback.js
│
├── index.js
├── .env
├── package.json
└── README.md
```

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd AI_chatbot
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key
```

## Running the Application

```bash
node index.js
```

## Available Commands

| Command | Description             |
| ------- | ----------------------- |
| /groq   | Switch to Groq model    |
| /gemini | Switch to Gemini model  |
| /help   | Show available commands |
| /clear  | Clear terminal screen   |
| /exit   | Exit application        |

## Example Usage

```text
(groq) You: Hello

AI: Hi! How can I help you today?

(groq) You: /gemini

Using Gemini Model

(gemini) You: Explain JavaScript

AI: JavaScript is a programming language...
```

## Fallback Architecture

The chatbot includes an automatic fallback mechanism.

Workflow:

1. User sends a prompt.
2. Selected model processes the request.
3. If the model fails:

   * Error is caught.
   * Secondary model is automatically selected.
   * Response is generated using the backup model.
4. User receives a response without interruption.

Example:

```text
Primary Model Failed.
Switching to Gemini...
Response Generated Successfully.
```

## Error Handling

The application handles:

* Missing API keys
* Invalid API keys
* Empty user input
* Network failures
* API downtime
* Service exceptions

## Technologies Used

* Node.js
* JavaScript (ES6+)
* Groq SDK
* Google Generative AI SDK
* dotenv
* readline
* chalk

## Why Async/Await?

Async/Await is used because API calls are asynchronous operations. It helps:

* Prevent blocking execution
* Improve readability
* Simplify error handling
* Manage API requests efficiently

## Learning Outcomes

* LLM API Integration
* Async JavaScript
* Environment Variables
* Model Switching
* Fallback Architecture
* Git & GitHub Workflow

## Future Improvements

* Streaming responses
* Chat history
* Multiple model support
* Context-aware conversations
* Configuration menu
* Logging system

## Author

amarsahu21724-max
