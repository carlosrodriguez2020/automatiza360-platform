# Leads API — contract

Base URL (local): `http://localhost:3000`

## GET /api/health
Checks the server is alive.
- **200** `{ "status": "ok" }`

## POST /api/leads
Creates a lead (from the landing form).

Request body (JSON):
| Field | Type | Required | Rules |
|---|---|---|---|
| name | string | yes | 2–100 characters |
| email | string | yes | valid email, max 150 |
| message | string | no | max 1000 characters |
| subscribed | boolean | no | default `false` |

Responses:
- **201** `{ "id": 1, "name": "...", "email": "...", "message": "...", "subscribed": false, "score": null, "createdAt": "..." }`
- **400** `{ "errors": { "email": "Invalid email" } }` (one entry per invalid field)

## GET /api/leads
Lists leads, newest first.
- Query params: `page` (default 1), `limit` (default 10, max 50)
- **200** `{ "data": [ ...leads ], "page": 1, "limit": 10, "total": 42 }`

## GET /api/leads/:id
- **200** the lead
- **404** `{ "error": "Lead not found" }`
