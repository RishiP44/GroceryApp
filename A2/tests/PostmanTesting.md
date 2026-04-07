# Postman API Testing Instructions

Use this file to test the backend API in Postman.

## Purpose
Check authentication, ownership rules, CRUD routes, and error handling without using the browser UI.

## Why Postman
- Postman can send custom headers like `Authorization: Bearer <token>`
- Browser address bar cannot send POST/PUT/PATCH/DELETE with headers
- Postman is better than the browser for direct API testing

## Base URL
- `http://localhost:3000`

## Step 1: Start the App
In Terminal A, run:
```powershell
npm run dev
```

## Step 2: Create Requests
Create these requests in a Postman collection.

### 1. Register
- Method: `POST`
- URL: `http://localhost:3000/api/auth/register`
- Headers: `Content-Type: application/json`
- Body type: `raw` -> `JSON`
- Body (raw JSON):
```json
{
  "name": "Postman User",
  "email": "postman_user@example.com",
  "password": "password123"
}
```

### 2. Login
- Method: `POST`
- URL: `http://localhost:3000/api/auth/login`
- Headers: `Content-Type: application/json`
- Body type: `raw` -> `JSON`
- Body (raw JSON):
```json
{
  "email": "postman_user@example.com",
  "password": "password123"
}
```

Save the returned token in a variable like `TOKEN_USER`.

### 3. Get Current User
- Method: `GET`
- URL: `http://localhost:3000/api/auth/me`
- Header:
  - `Authorization: Bearer {{TOKEN_USER}}`

If you see:
```json
{
  "error": "Missing or invalid Authorization header. Use: Authorization: Bearer <token>"
}
```
it means the token was not saved from the login response or the header was not added correctly.

Fix:
- Run the `Login` request first
- Copy the returned `token`
- Save it in `TOKEN_USER`
- Send the request again with `Authorization: Bearer {{TOKEN_USER}}`

### 4. Create Item
- Method: `POST`
- URL: `http://localhost:3000/api/items`
- Headers:
  - `Authorization: Bearer {{TOKEN_USER}}`
  - `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "name": "Milk",
  "quantity": 10,
  "category": "Dairy"
}
```

### 5. Get Items
- Method: `GET`
- URL: `http://localhost:3000/api/items`
- Header:
  - `Authorization: Bearer {{TOKEN_USER}}`

### 6. Update Item
- Method: `PUT`
- URL: `http://localhost:3000/api/items/{{ITEM_ID}}`
- Headers:
  - `Authorization: Bearer {{TOKEN_USER}}`
  - `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "name": "Milk 2%",
  "quantity": 5,
  "category": "Dairy",
  "purchased": false
}
```

### 7. Toggle Purchased
- Method: `PATCH`
- URL: `http://localhost:3000/api/items/{{ITEM_ID}}/toggle`
- Header:
  - `Authorization: Bearer {{TOKEN_USER}}`

### 8. Delete Item
- Method: `DELETE`
- URL: `http://localhost:3000/api/items/{{ITEM_ID}}`
- Header:
  - `Authorization: Bearer {{TOKEN_USER}}`

## What to Check
- Register returns a token
- Login returns a token
- Protected routes require `Authorization: Bearer <token>`
- Non-owner access returns `403`
- Missing token returns `401`
- Data is saved and returned correctly

## Common Errors and Fixes

- `{"error":"name is required"}` means the register request did not send the `name` field or the body was not set to `raw` JSON.
- `{"error":"email and password are required"}` means the login request did not send one or both fields or the body was not set to `raw` JSON.
- `{"error":"Missing or invalid Authorization header"}` means the request needs the `Authorization: Bearer <token>` header.

If you see those errors, check that:
- Postman request method is correct (`POST` for register/login)
- Body is set to `raw`
- Raw body format is `JSON`
- The JSON keys are spelled exactly `name`, `email`, and `password`

## Notes
- Do not type `POST /api/auth/register` or `POST /api/items` into the browser address bar
- Browser is only useful for opening the UI at `http://localhost:3000`
- Postman is the correct tool for direct API testing

## Importable Ownership Test Script

You can import and run this collection directly in Postman Runner:
- `tests/PostmanOwnershipTests.collection.json`

It automatically tests:
- register/login for two users
- create item as User A
- `403` on User B update/delete attempts
- `401` on missing Authorization header
- cleanup delete as User A
