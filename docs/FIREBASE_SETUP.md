# Firebase Setup Checklist

## Authentication
- Enable Email/Password
- Enable Google
- Enable Apple only after Apple Developer identifiers are configured
- Add localhost and production domains to authorized domains

## Firestore
Collection: `listings`

Required fields:
- ownerId
- title
- type
- latitude
- longitude
- address
- dates
- hours
- image
- tags
- status
- createdAt
- updatedAt

## Storage
Listing images live under:

`listing-images/{userId}/{timestamp}-{filename}`

## Security
Use the included rules as the starting point. Review them with a security-focused developer before public launch.

## Next backend work
- Real user profile documents
- Saved-listing synchronization
- Trail synchronization
- Geohash queries for nearby listings
- Server-side moderation
- Push notifications
