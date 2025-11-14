// firebase/api.js
import { doc, getDoc, setDoc } from "firebase/firestore";
import { getDb } from "./config";
import { transformSyllabusData } from "../utils/transformSyllabus";

export async function loadSyllabusFromCloud() {
  // Only run on client side
  if (typeof window === 'undefined') {
    console.warn('Firebase not available (server-side)');
    return null;
  }

  // Initialize Firebase if needed
  const db = getDb();
  if (!db) {
    console.warn('Firebase not initialized. Check environment variables.');
    return null;
  }

  try {
    // collection: "exam_planner", doc: "syllabus_v1"
    const DOC_REF = doc(db, "exam_planner", "syllabus_v1");
    
    // Add timeout to prevent hanging
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Firebase request timeout')), 10000)
    );
    
    const snap = await Promise.race([
      getDoc(DOC_REF),
      timeoutPromise
    ]);
    
    if (!snap.exists()) {
      console.error('❌ Firebase document "exam_planner/syllabus_v1" does not exist');
      console.log('Please make sure the document exists in Firestore with the correct structure');
      return null;
    }
    
    const data = snap.data();
    console.log('📦 Raw Firebase data received:', JSON.stringify(data, null, 2));
    console.log('📦 Data keys:', Object.keys(data));
    
    // Try to extract the actual data
    let rawData = null;
    
    // Handle different storage formats
    if (data.payload) {
      console.log('✅ Found data in "payload" field');
      rawData = data.payload;
    } else if (Array.isArray(data)) {
      console.log('✅ Found data as direct array');
      rawData = data;
    } else if (data.subjects && Array.isArray(data.subjects)) {
      console.log('✅ Found data in "subjects" field');
      rawData = data;
    } else {
      // Try to find any array in the data
      const keys = Object.keys(data);
      console.log('🔍 Searching for array in data keys:', keys);
      for (const key of keys) {
        if (Array.isArray(data[key])) {
          console.log(`✅ Found array in key "${key}"`);
          rawData = data[key];
          break;
        }
      }
      // If still no array, use the whole data object
      if (!rawData) {
        console.log('⚠️ No array found, using whole data object');
        rawData = data;
      }
    }
    
    console.log('📋 Extracted raw data type:', Array.isArray(rawData) ? 'Array' : typeof rawData);
    console.log('📋 Extracted raw data:', rawData);
    
    // Transform the data to UI format
    const transformed = transformSyllabusData(rawData);
    console.log('🔄 Transformation result:', transformed);
    
    if (!transformed) {
      console.error('❌ Transformation returned null');
      return null;
    }
    
    if (!transformed.subjects || !Array.isArray(transformed.subjects)) {
      console.error('❌ Transformed data missing subjects array');
      return null;
    }
    
    console.log(`✅ Successfully transformed ${transformed.subjects.length} subjects`);
    console.log('📚 Subject names:', transformed.subjects.map(s => s.name));
    
    return transformed;
  } catch (error) {
    console.error('Error loading from Firebase:', error);
    // Check if it's a blocked request (ad blocker)
    if (error.message?.includes('blocked') || error.code === 'unavailable') {
      console.warn('Firebase request was blocked. This might be due to an ad blocker.');
    }
    throw error;
  }
}

export async function saveSyllabusToCloud(payload) {
  // Only run on client side
  if (typeof window === 'undefined') {
    console.warn('Firebase not available (server-side)');
    return false;
  }

  // Initialize Firebase if needed
  const db = getDb();
  if (!db) {
    console.warn('Firebase not initialized. Check environment variables.');
    return false;
  }

  try {
    const DOC_REF = doc(db, "exam_planner", "syllabus_v1");
    
    // Add timeout
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Firebase save timeout')), 10000)
    );
    
    await Promise.race([
      setDoc(DOC_REF, { payload, updatedAt: new Date().toISOString() }),
      timeoutPromise
    ]);
    
    console.log('Saved to Firebase successfully');
    return true;
  } catch (error) {
    console.error('Error saving to Firebase:', error);
    // Check if it's a blocked request
    if (error.message?.includes('blocked') || error.code === 'unavailable') {
      console.warn('Firebase save was blocked. This might be due to an ad blocker.');
    }
    throw error;
  }
}

// Countdown date functions
export async function loadCountdownDate() {
  // Only run on client side
  if (typeof window === 'undefined') {
    console.warn('Firebase not available (server-side)');
    return null;
  }

  // Initialize Firebase if needed
  const db = getDb();
  if (!db) {
    console.warn('Firebase not initialized. Check environment variables.');
    return null;
  }

  try {
    const DOC_REF = doc(db, "exam_planner", "countdown_date");
    
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Firebase request timeout')), 10000)
    );
    
    const snap = await Promise.race([
      getDoc(DOC_REF),
      timeoutPromise
    ]);
    
    if (!snap.exists()) {
      console.log('Countdown date document does not exist');
      return null;
    }
    
    const data = snap.data();
    return data.endDate || null;
  } catch (error) {
    console.error('Error loading countdown date from Firebase:', error);
    if (error.message?.includes('blocked') || error.code === 'unavailable') {
      console.warn('Firebase request was blocked. This might be due to an ad blocker.');
    }
    return null;
  }
}

export async function saveCountdownDate(endDate) {
  // Only run on client side
  if (typeof window === 'undefined') {
    console.warn('Firebase not available (server-side)');
    return false;
  }

  // Initialize Firebase if needed
  const db = getDb();
  if (!db) {
    console.warn('Firebase not initialized. Check environment variables.');
    return false;
  }

  try {
    const DOC_REF = doc(db, "exam_planner", "countdown_date");
    
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Firebase save timeout')), 10000)
    );
    
    await Promise.race([
      setDoc(DOC_REF, { 
        endDate: endDate,
        updatedAt: new Date().toISOString() 
      }),
      timeoutPromise
    ]);
    
    console.log('Countdown date saved to Firebase successfully');
    return true;
  } catch (error) {
    console.error('Error saving countdown date to Firebase:', error);
    if (error.message?.includes('blocked') || error.code === 'unavailable') {
      console.warn('Firebase save was blocked. This might be due to an ad blocker.');
    }
    throw error;
  }
}
