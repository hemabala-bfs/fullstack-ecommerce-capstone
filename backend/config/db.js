import mongoose from 'mongoose';

const dbState = {
  connected: false,
  mode: 'demo',
  database: null,
  lastError: null,
};

function hasValidConnectionString(uri) {
  if (!uri || typeof uri !== 'string') return false;
  const trimmed = uri.trim();
  if (!trimmed) return false;
  if (trimmed.includes('<username>') || trimmed.includes('<password>') || trimmed.includes('<cluster>')) {
    return false;
  }
  return trimmed.startsWith('mongodb://') || trimmed.startsWith('mongodb+srv://');
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  const allowDemoFallback = process.env.ALLOW_DEMO_FALLBACK !== 'false';

  if (!hasValidConnectionString(uri)) {
    dbState.connected = false;
    dbState.mode = 'demo';
    dbState.database = null;
    dbState.lastError = 'MONGODB_URI is not configured';

    if (!allowDemoFallback) {
      throw new Error('MONGODB_URI is required when ALLOW_DEMO_FALLBACK=false');
    }

    console.warn(
      '[DB] MONGODB_URI not configured. Running in local in-memory DEMO mode (changes will not persist across restarts).'
    );
    return dbState;
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    dbState.connected = true;
    dbState.mode = 'mongodb';
    dbState.database = conn.connection.name;
    dbState.lastError = null;
    console.log(`[DB] Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
    return dbState;
  } catch (error) {
    dbState.connected = false;
    dbState.mode = 'demo';
    dbState.database = null;
    dbState.lastError = error.message;

    if (!allowDemoFallback) {
      throw error;
    }

    console.warn(
      `[DB] MongoDB connection failed (${error.message}). Falling back to local in-memory DEMO mode.`
    );
    return dbState;
  }
}

export function isMongoConnected() {
  return dbState.connected && mongoose.connection.readyState === 1;
}

export function getDbStatus() {
  return {
    connected: isMongoConnected(),
    mode: isMongoConnected() ? 'mongodb' : 'demo',
    database: isMongoConnected() ? dbState.database : null,
    persistent: isMongoConnected(),
    ...(dbState.lastError && !isMongoConnected() ? { notice: dbState.lastError } : {}),
  };
}
