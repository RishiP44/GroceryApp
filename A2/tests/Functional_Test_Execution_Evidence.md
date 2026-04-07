# Functional Test Execution Evidence (Team 3)

Execution Date: 2026-04-02
Executed By: Team 3

## 1. Command Executed
```powershell
npm run test:api
```

## 2. Captured Output
```text
=== API Smoke Test ===
Register email: Ma@Team3R.com
Login email: Ma@Team3L.com
register_ok=True - Register requests worked and returned tokens
token_type=Bearer - Login returned a Bearer token
owner_items=3 - Owner can see their own saved item(s)
other_items=0 - Other user cannot see someone else's item(s)
forbidden_put=403 - Non-owner update was blocked with 403
missing_auth=401 - Missing token was blocked with 401
=== Smoke Test Complete ===
```

## 3. Interpretation
- Registration/login functionality is working.
- JWT token type is correct (Bearer).
- Ownership isolation is working (other user sees 0 owner items).
- Ownership enforcement is working (403 on non-owner update).
- Auth guard is working (401 when token is missing).

## 4. Logging Evidence (Access Log Tail)
```text
2026-04-02T16:31:39.677Z | GET /api/health | 200 | anonymous | 2ms
2026-04-02T16:31:39.822Z | POST /api/auth/register | 409 | anonymous | 7ms
2026-04-02T16:31:39.991Z | POST /api/auth/login | 200 | anonymous | 90ms
2026-04-02T16:31:40.209Z | POST /api/items | 201 | 69ce9141f18c355826a67d5e:ma@team3r.com | 6ms
2026-04-02T16:31:40.256Z | PUT /api/items/69ce99ec734ebdd7e2f784ea | 403 | 69ce9141f18c355826a67d61:ma@team3l.com | 9ms
2026-04-02T16:31:40.263Z | GET /api/items | 401 | anonymous | 2ms
```

## 5. Postman Ownership Collection
Collection file:
- tests/PostmanOwnershipTests.collection.json

Validated through collection tests:
- User B cannot update/delete User A item (403)
- Missing authorization returns 401
- Owner cleanup delete returns 204

## 6. Result Summary
- Positive tests: Pass
- Negative tests: Pass
- Blockers: None
- Team 3 functional execution status: Complete
