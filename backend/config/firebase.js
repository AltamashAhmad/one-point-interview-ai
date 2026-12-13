// firebase-admin 14 only offers the modular API (firebase-admin/app, /firestore, ...).
// This file builds the same `admin` object the rest of the backend already uses
// (admin.firestore(), admin.firestore.FieldValue, admin.auth(), admin.appCheck()),
// so no route or middleware has to change.
const { initializeApp, getApps, cert } = require('firebase-admin/app');
const { getFirestore, FieldValue, AggregateField } = require('firebase-admin/firestore');
const { getAuth } = require('firebase-admin/auth');
const { getAppCheck } = require('firebase-admin/app-check');
const logger = require('../utils/logger');

// Lazy-init Firebase Admin — only runs once
if (!getApps().length) {
  const requiredEnvVars = ['FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY'];
  const missing = requiredEnvVars.filter((v) => !process.env[v]);

  if (missing.length > 0) {
    throw new Error(`Missing Firebase Admin env vars: ${missing.join(', ')}`);
  }

  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      // Handle newline escaping in env vars
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    }),
  });

  logger.info('Firebase Admin initialized');
}

const firestore = () => getFirestore();
firestore.FieldValue = FieldValue;
firestore.AggregateField = AggregateField;

const admin = {
  apps: getApps(),
  firestore,
  auth: () => getAuth(),
  appCheck: () => getAppCheck(),
};

module.exports = admin;
