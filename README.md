# LaVida Health Buddy 😎

LaVida Health Buddy is a symptom checker web app built with Next.js 13 and integrated with Google Gemini and OpenRouter APIs.

## Features

- **Symptom Analysis:** Enter your gender, age, and symptoms to get a brief explanation of possible conditions.
- **Dual API Support:** Supports both Google Gemini and OpenRouter (for free models like Mistral).
- **Responsive Design:** A clean, mobile-friendly interface built with CSS Modules.
- **Custom Typography:** Uses OpenAI's ColfaxAI fonts for a premium look and feel.

## Getting Started

### Prerequisites

- Node.js 18+
- NPM or Yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd lavidaweb
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add your API keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

### Running the App

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

## Technology Stack

- **Framework:** Next.js 13 (Pages Router)
- **Language:** TypeScript
- **Styling:** CSS Modules
- **AI Models:** Google Gemini 1.0 Pro, OpenRouter (Mistral 7B)

## License

This project is open-source and available under the MIT License.
