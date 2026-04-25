# Quote Generator — Frontend for n8n Workflow

## Project Overview

A React web app that lets users generate professional quotes by submitting a form to an n8n webhook. The app:
1. Collects **project description**, **estimated hours**, and **client type** from the user
2. POSTs the data to an n8n webhook
3. Receives a JSON response and renders it as a styled quote

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Package manager | npm |
| Deployment | Vercel (via GitHub) |

---

## Project Structure

```
/
├── public/
├── src/
│   ├── components/
│   │   ├── QuoteForm.jsx       # Input form
│   │   └── QuoteDisplay.jsx    # Rendered quote output
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Tailwind base styles only
├── .env.local                  # Local secrets — gitignored
├── .env.example                # Committed template
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Environment Variables

Vite exposes env vars to the browser only if prefixed with `VITE_`.

```
# .env.local (never commit this file)
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-endpoint
```

```
# .env.example (commit this as a template)
VITE_N8N_WEBHOOK_URL=
```

Access in code:
```js
const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
```

---

## n8n Webhook Integration

**Method:** POST  
**URL:** `import.meta.env.VITE_N8N_WEBHOOK_URL`

### Request payload
```json
{
  "description": "Build a landing page for a SaaS product",
  "estimatedHours": 20,
  "clientType": "startup"
}
```

`clientType` values: `"startup"` | `"smb"` | `"enterprise"`

### Response
n8n returns JSON. The exact shape depends on the workflow — treat it as flexible. The `QuoteDisplay` component should handle partial/missing fields gracefully. Example expected shape:
```json
{
  "quoteId": "Q-1001",
  "clientType": "startup",
  "lineItems": [
    { "description": "...", "hours": 10, "rate": 100, "total": 1000 }
  ],
  "subtotal": 1000,
  "tax": 100,
  "total": 1100,
  "notes": "Valid for 30 days"
}
```

---

## Form Fields

| Field | Type | Values |
|---|---|---|
| Project description | textarea | Free text |
| Estimated hours | number input | Positive integer |
| Client type | select | Startup / SMB / Enterprise |

---

## Development Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

---

## Code Conventions

- **Components:** functional components with hooks only — no class components
- **No TypeScript** — plain JSX throughout
- **Styling:** Tailwind utility classes only; avoid writing custom CSS unless absolutely necessary
- **No comments** on obvious code — only comment non-obvious constraints or workarounds
- **Error states:** always render a visible error message when the webhook call fails
- **Loading state:** disable the submit button and show a spinner while the request is in flight

---

## Skills & MCP Tools

### Frontend Designer Skill
Use the **frontend designer skill** (`/design` or as prompted) for all UI layout and component design decisions. Describe the component's purpose and let the skill generate the Tailwind-based JSX.

### GitHub MCP
No repo exists yet. When pushing for the first time:
1. Use the GitHub MCP to **create a new repo** (suggested name: `n8n-quote-generator`)
2. Initialize git locally, add the remote, and push
3. Connect the repo to Vercel for automatic deploys

---

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Framework preset:** Vite
4. Add environment variable: `VITE_N8N_WEBHOOK_URL` → your production webhook URL
5. Every push to `main` triggers a redeploy automatically
