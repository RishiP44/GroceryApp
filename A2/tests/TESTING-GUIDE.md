# Testing Guide - UI and API in Separate Terminals

Use this workflow to keep the app running normally in UI while testing APIs separately.

## Terminal Workflow

1. Terminal A (run app)
```powershell
npm run dev
```

2. Browser (UI)
- Open `http://localhost:3000`
- Register/login with your own account in the UI
- Add/edit/delete items from UI

3. Terminal B (API tests)
```powershell
npm run test:api
```

This runs API smoke tests from `tests/api-smoke.ps1` while UI stays open.

## Notes

- Do not run `npm start` and `npm run dev` together.
- Use one server command only.
- Postman is optional.

## Optional Manual API Test (Terminal B)

```powershell
$base='http://localhost:3000'
$u='user_' + [guid]::NewGuid().ToString('N').Substring(0,8) + '@example.com'
$p='password123'

$r = Invoke-RestMethod -Method Post -Uri "$base/api/auth/register" -ContentType 'application/json' -Body (@{
  name='Manual User'
  email=$u
  password=$p
} | ConvertTo-Json)

$h=@{ Authorization="Bearer $($r.token)"; 'Content-Type'='application/json' }

Invoke-RestMethod -Method Post -Uri "$base/api/items" -Headers $h -Body (@{
  name='Manual Item'
  quantity=2
  category='Test'
} | ConvertTo-Json)

Invoke-RestMethod -Method Get -Uri "$base/api/items" -Headers $h
```

## Postman (Optional)

1. Create request: `POST http://localhost:3000/api/auth/register`
```json
{
  "name": "Postman User",
  "email": "postman_user@example.com",
  "password": "password123"
}
```

2. Save returned token.

3. Add header for protected routes:
- `Authorization: Bearer <token>`

4. Test routes:
- `GET /api/items`
- `POST /api/items`
- `PUT /api/items/:id`
- `PATCH /api/items/:id/toggle`
- `DELETE /api/items/:id`

## Port 3000 Fix

If port 3000 is busy:
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```
