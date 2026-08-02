# Architecture

## UI
Feature-based React pages with reusable listing, navigation, and detail components.

## State
Zustand handles local saved listings, Trail stops, created listings, and selected listing state. Persistence uses browser storage.

## Data
`sampleListings.ts` is the temporary local source. The next milestone replaces it with a Firestore repository.

## Maps
React Leaflet and OpenStreetMap provide the current map experience. Provider abstraction should be added before paid production routing.

## Native
Capacitor wraps the production web build for iOS and Android and provides access to native plugins.

## Backend next
1. Firebase Authentication
2. Firestore listing repository
3. Cloud Storage photo uploads
4. Security rules
5. Push notifications
