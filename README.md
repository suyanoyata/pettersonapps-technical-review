# PettersonApps Technical Review

A React Native task management application built with Expo and Firebase.

## Table of Contents
- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Firebase Configuration](#firebase-configuration)
- [Development](#development)
- [Architecture](#architecture)
- [Troubleshooting](#troubleshooting)

## Overview
This project is a technical review application for PettersonApps with the following features:
- Task management with filtering
- CRUD operations using Firebase
- Cross-platform support (iOS, Android)

### How to Access
Use your device's camera:

<div align="center">
   <img width="25%" src="./expo-qr.png" alt="Expo Go QR Code" />
</div>

Or access using link: [Open the demo](exp+://expo-development-client/?url=https://u.expo.dev/a96640dd-32a8-45c1-afda-99be4c16eb84/group/bccf07bf-e1b4-4995-8d9b-f0f04da543a7)

## Prerequisites

Before you begin, ensure you have the following installed:
- **Bun** (recommended) or npm
- **Firebase CLI** - Install with `npm install -g firebase-tools`

## Setup

### 1. Firebase Project Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new Firebase project
3. Enable Firestore Database:
4. Copy your project credentials:
    - Go to Project Overview
    - Click "Add app" and select "Web"
    - Copy the configuration object
5. Environment Configuration:
    - Copy `.env.example` to `.env`
    - Paste your Firebase credentials into the `.env` file

### 2. Configure Firestore Rules and Indexes
1. Initialize Firebase locally:
   ```bash
   firebase init
   ```
2. When prompted:
   - Select **Firestore** from the features list
   - Choose your Firebase project from the list
   - Use default configurations for database files

3. Deploy your Firestore rules:
   ```bash
   firebase deploy
   ```

## Installation

Install all project dependencies using your preferred package manager:

```bash
# Using Bun (recommended)
bun install

# Or using npm
npm install
```

## Running the Application

### Start the Development Server

```bash
bun start
```

This will start the Expo development server and display a QR code in your terminal. From now you can scan the QR code and use Expo Go application.

### Platform-Specific Development

1. Create project folders:
```bash
  npx expo prebuild -p ios
  npx expo prebuild -p android
```

**iOS Development:**
```bash
bun ios
```

**Android Development:**
```bash
bun android
```

## Architecture

### Project Structure

This project follows a **feature-sliced-design** architecture

### State Management

The application uses **two state managers**:

#### 1. **TanStack React Query**
- Manages Firestore data fetching, caching, and synchronization
- Used in `api/` folders for data queries and mutations
- Handles automatic cache invalidation and background refetching

#### 2. **Zustand**
- Manages local state that doesn't come from the server
- Used for task status/tags, search query filtering across components

### Firestore Integration

#### Data Layer Architecture:
- **Firebase Configuration** (`_shared/lib/firebase.ts`): Centralized initialization with environment variables
- **Services Layer** (`tasks/services/tasks-service.ts`): Direct Firestore operations
  - Handles queries with filtering constraints (status, tags, search)
  - CRUD operations (Create, Read, Update, Delete)
- **API Layer** (`tasks/api/`): React Query wrappers around services

#### Authentication:
- Firebase Auth with auth services at `auth/services/auth-service.ts`
- Credentials stored in AsyncStorage
- Custom hook `useAuth()` provides authentication state

### Data Models & Validation

- **Zod** schemas define data structures and validation rules
- Task models in `tasks/models/task-model.ts` ensure type safety
- Custom error types in `_shared/types/errors.ts` for better error handling

## Development

### Tech Stack

- **Framework:** React Native with Expo
- **Routing:** Expo Router
- **State Management:** TanStack React Query & Zustand
- **Forms:** React Hook Form
- **Validation**: Zod
- **Database:** Firebase Firestore
- **Styling:** Tailwind CSS (Uniwind)
- **Linting:** Biome & ESLint

## Firebase Configuration

### Environment Variables

Create a `.env` file in the root directory with your Firebase credentials:

```
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```
## Troubleshooting

### Common Issues

**"FirebaseError: Firestore rules rejected request"**
- Check your Firestore security rules in the Firebase Console
- Ensure rules have been deployed with `firebase deploy`

**"FirebaseError: The query requires an index."**
- Check your Firestore indexes in the Firebase Console
- Ensure that all indexes in Firebase rules have `Enabled` status instead of `Building`