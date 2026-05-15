
# TESTING-GUIDE

This guide consolidates all instructions for testing the application using the UI, Terminal (PowerShell), and Postman.

---

## 1. UI Testing Instructions

**Purpose:**
- Check that the app works visually and that users can register, login, and manage items through the UI.

**Steps:**
1. Start the app in Terminal A:
  ```powershell
  npm run dev
  ```
2. Open the browser:
  - http://localhost:3000
3. Test authentication in the UI:
  - Use the Register tab to create a new account
  - Use the Login tab to sign in with an existing account
4. Test item management in the UI:
  - Add a new item
  - Edit an item
  - Mark an item as purchased
  - Delete an item
5. Test page behavior:
  - Refresh the page
  - Confirm a valid logged-in session stays logged in after refresh
  - Confirm invalid or expired sessions return to the login screen

**What to Observe:**
- Forms submit correctly
- Errors are shown clearly
- Items appear in the list after saving
- Refresh keeps the user signed in when the token is valid
- Logout returns the user to the login/register screen
- The browser UI stays responsive

---

## 2. Terminal (PowerShell) API Testing Instructions

**Purpose:**
- Check that the backend routes, authentication, ownership rules, and database behavior work correctly.

**Smoke Test Accounts:**
- Register email: `Ma@Team3R.com`
- Login email: `Ma@Team3L.com`
- Password for both: `123456`

**Steps:**
1. Start the app in Terminal A:
  ```powershell
  npm run dev
  ```
2. Open a second terminal for API testing.
3. Run the smoke test script:
  ```powershell
  npm run test:api
  ```
  Expected output:
  ```powershell
  register_ok=True - Register requests worked or existing accounts were reused
  token_type=Bearer - Login or reused session returned a Bearer token
  owner_items=1 - Owner can see their own saved item(s)
  other_items=0 - Other user cannot see someone else's item(s)
  forbidden_put=403 - Non-owner update was blocked
  missing_auth=401 - Missing token was blocked
  ```
4. Or run manual API tests with PowerShell (see below for example).

**Manual API Test Example:**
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
  name='Manual Item'
  quantity=2
  category='Test'
} | ConvertTo-Json)
# Get items
Invoke-RestMethod -Method Get -Uri "$base/api/items" -Headers $h
```

---

## 3. Postman API Testing Instructions

**Purpose:**
- Check authentication, ownership rules, CRUD routes, and error handling without using the browser UI.

**Why Postman:**
- Postman can send custom headers like `Authorization: Bearer <token>`
- Browser address bar cannot send POST/PUT/PATCH/DELETE with headers
- Postman is better than the browser for direct API testing

**Base URL:**
- `http://localhost:3000`

**Steps:**
1. Start the App in Terminal A:
  ```powershell
  npm run dev
  ```
2. Create these requests in a Postman collection:
  - Register (POST /api/auth/register)
  - Login (POST /api/auth/login)
  - Get Current User (GET /api/auth/me)
  - CRUD operations for /api/items

**Example Register Request:**
- Method: `POST`
- URL: `http://localhost:3000/api/auth/register`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "name": "Postman User",
  "email": "postman_user@example.com",
  "password": "password123"
}
```

**Example Login Request:**
- Method: `POST`
- URL: `http://localhost:3000/api/auth/login`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "email": "postman_user@example.com",
  "password": "password123"
}
```

**Save the returned token in a variable like `TOKEN_USER` and use it for authenticated requests.**

---

## Notes
- Do not run `npm start` and `npm run dev` together.
- Use one server command only.
- Postman is optional.
- Browser testing is for UI behavior.
- If you want to test the backend directly, use terminal testing instead.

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
