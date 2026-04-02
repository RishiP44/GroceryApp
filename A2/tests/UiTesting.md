# UI Testing Instructions

Use this file to test the application in the browser.

## Purpose
Check that the app works visually and that users can register, login, and manage items through the UI.

## Steps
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

## What to Observe
- Forms submit correctly
- Errors are shown clearly
- Items appear in the list after saving
- Refresh keeps the user signed in when the token is valid
- Logout returns the user to the login/register screen
- The browser UI stays responsive

## Notes
- Browser testing is for UI behavior.
- Do not type POST or PUT API URLs directly into the browser address bar.
- If you want to test the backend directly, use terminal testing instead.
