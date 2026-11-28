# Environment Variables

Copy `.env.example` to `.env.local`.

| Variable | Public? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Yes | Django origin, e.g. `http://127.0.0.1:8000` |
| `NEXT_PUBLIC_APP_URL` | Yes | Frontend origin for metadata |

## Rules

- Only non-secret values may use `NEXT_PUBLIC_`
- Never put JWT secrets, SMTP keys, Telegram bot tokens, or storage keys in frontend env
- Backend must allow the frontend origin in `CORS_ALLOWED_ORIGINS`
