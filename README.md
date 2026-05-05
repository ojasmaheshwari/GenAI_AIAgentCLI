# Assignment 02 - AI Agent CLI Tool

This project implements a conversational CLI AI agent that can accept natural language instructions and execute tasks in looped steps:

- `START`
- `THINK`
- `TOOL`
- `OBSERVE`
- `OUTPUT`

It includes tools for:
- creating/editing local files,
- listing/reading generated project files.

The included generated output is a Scaler-like webpage in `scaler_clone/` with:

- Header
- Hero section
- Footer

## Prerequisites

- Node.js 18+
- OpenRouter API key

## Setup

```bash
npm install
cp .env.example .env
```

Add your API key in `.env`:

```bash
OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENROUTER_MAX_TOKENS=2500
```

## Run

```bash
npm start
```

Then provide instructions, for example:

```text
Create a folder named scaler_clone and generate a Scaler Academy style webpage with header, hero and footer using HTML, CSS and JS
```

## Output Files

Generated webpage files are available in:

- `scaler_clone/index.html`
- `scaler_clone/style.css`
- `scaler_clone/script.js`
