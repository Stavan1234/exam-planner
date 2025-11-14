// firebase/config.js
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Lazy initialization - only initialize when needed
let app = null;
let db = null;
let isInitializing = false;

function getFirebaseConfig() {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
}

// Validate that all required environment variables are present
function validateFirebaseConfig() {
  const config = getFirebaseConfig();
  const requiredVars = [
    { key: 'apiKey', envVar: 'NEXT_PUBLIC_FIREBASE_API_KEY' },
    { key: 'authDomain', envVar: 'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN' },
    { key: 'projectId', envVar: 'NEXT_PUBLIC_FIREBASE_PROJECT_ID' },
    { key: 'storageBucket', envVar: 'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET' },
    { key: 'messagingSenderId', envVar: 'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID' },
    { key: 'appId', envVar: 'NEXT_PUBLIC_FIREBASE_APP_ID' },
  ];

  const missingVars = requiredVars.filter(
    (item) => !config[item.key] || config[item.key] === undefined
  );

  if (missingVars.length > 0) {
    const missingEnvVars = missingVars.map(v => v.envVar).join(', ');
    console.warn(
      `Missing Firebase environment variables: ${missingEnvVars}`
    );
    console.warn(
      `Please create a .env.local file in the project root with these variables.`
    );
    return false;
  }

  return true;
}

// Initialize Firebase lazily
function initializeFirebase() {
  // Only run on client side
  if (typeof window === 'undefined') {
    return null;
  }

  // If already initialized, return existing db
  if (db) {
    return db;
  }

  // If currently initializing, wait
  if (isInitializing) {
    return null;
  }

  isInitializing = true;

  try {
    // Validate config
    if (!validateFirebaseConfig()) {
      console.error(
        'Firebase configuration is incomplete. Please set all NEXT_PUBLIC_FIREBASE_* environment variables.'
      );
      isInitializing = false;
      return null;
    }

    const firebaseConfig = getFirebaseConfig();

    // Initialize app if not already initialized
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
      console.log('Firebase initialized successfully');
    } else {
      app = getApps()[0];
    }

    // Get Firestore instance
    db = getFirestore(app);
    isInitializing = false;
    return db;
  } catch (error) {
    console.error('Error initializing Firebase:', error);
    isInitializing = false;
    db = null;
    return null;
  }
}

// Export a function that ensures Firebase is initialized
export function getDb() {
  if (!db) {
    return initializeFirebase();
  }
  return db;
}

// For backward compatibility, export db (but it will be null until initialized)
export { db };
