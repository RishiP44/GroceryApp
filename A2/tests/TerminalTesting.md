# Terminal Testing Instructions

Use this file to test the API directly from PowerShell.

## Purpose
Check that the backend routes, authentication, ownership rules, and database behavior work correctly.

## Smoke Test Accounts
- Register email: `Ma@Team3R.com`
- Login email: `Ma@Team3L.com`
- Password for both: `123456`

If those accounts already exist, the smoke test will reuse them by logging in.

## Steps
1. Start the app in Terminal A:
```powershell
npm run dev
```

2. Open a second terminal for API testing.

3. Run the smoke test script:
```powershell
npm run test:api
```

Expected short output:
```powershell
register_ok=True - Register requests worked or existing accounts were reused
token_type=Bearer - Login or reused session returned a Bearer token
owner_items=1 - Owner can see their own saved item(s)
other_items=0 - Other user cannot see someone else's item(s)
forbidden_put=403 - Non-owner update was blocked
missing_auth=401 - Missing token was blocked
```

4. Or run manual API tests with PowerShell.

## Manual API Test Example
```powershell
$base='http://localhost:3000'

# Register
$r = Invoke-RestMethod -Method Post -Uri "$base/api/auth/register" -ContentType 'application/json' -Body (@{
  name='Manual User'
  email='manual_user@example.com'
  password='password123'
} | ConvertTo-Json)

# Login
$login = Invoke-RestMethod -Method Post -Uri "$base/api/auth/login" -ContentType 'application/json' -Body (@{
  email='manual_user@example.com'
  password='password123'
} | ConvertTo-Json)

# Use token
$h=@{ Authorization="Bearer $($login.token)"; 'Content-Type'='application/json' }

# Create item
Invoke-RestMethod -Method Post -Uri "$base/api/items" -Headers $h -Body (@{
  name='Terminal Item'
  quantity=1
  category='Test'
} | ConvertTo-Json)

# Read items
Invoke-RestMethod -Method Get -Uri "$base/api/items" -Headers $h
```

## What to Observe
- Register returns a JWT token
- Login returns a JWT token
- Smoke test prints the short summary lines above
- Protected routes work only with `Authorization: Bearer <token>`
- Ownership checks return `403` for non-owners
- Missing token returns `401`
- Data saves correctly in the database

## Notes
- Terminal testing is for API behavior.
- The browser address bar is not used for POST, PUT, PATCH, or DELETE tests.
- Postman is optional; PowerShell is enough.
