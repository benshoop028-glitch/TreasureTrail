# TreasureTrail Production React v2 — Firebase Ready

This milestone adds production boundaries for accounts, shared listings, and photo storage.

## Added
- Email/password sign up and sign in
- Google sign in
- Apple sign in
- Auth state context
- Protected posting route
- Local repository fallback before Firebase is configured
- Firestore listing repository
- Firebase Storage image uploads
- Firestore security rules
- Storage security rules
- Firestore index configuration
- Firebase Hosting configuration
- Auth-aware profile and sign out

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Without Firebase environment values, the app remains usable in local-preview mode. Live sign-in is disabled and listings are stored locally.

## Firebase setup
1. Create a Firebase project.
2. Add a Web app.
3. Enable Email/Password, Google, and Apple authentication providers as needed.
4. Create Firestore and Storage.
5. Copy the public Web configuration into `.env.local`.
6. Deploy rules:

```bash
npx firebase-tools login
npx firebase-tools use <project-id>
npx firebase-tools deploy --only firestore:rules,firestore:indexes,storage
```

## Important
Apple sign-in requires Apple Developer configuration and authorized domains. Native iOS builds still require Xcode or a cloud macOS build system.
