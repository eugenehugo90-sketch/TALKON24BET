import "server-only";

import {
  applicationDefault,
  cert,
  getApps,
  initializeApp
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";
import { getDatabase } from "firebase-admin/database";

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

if (!projectId) {
  throw new Error("Firebase project ID is missing.");
}

const credential =
  clientEmail && privateKey
    ? cert({
        projectId,
        clientEmail,
        privateKey
      })
    : applicationDefault();

const adminApp =
  getApps().length > 0
    ? getApps()[0]
    : initializeApp({
        credential,
        projectId,
        databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL
      });

export const adminAuth = getAuth(adminApp);
export const adminDatabase = getDatabase(adminApp);