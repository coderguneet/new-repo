import mongoose from 'mongoose';

// In serverless, each function invocation may reuse an existing connection
// or create a new one. We cache the connection promise to avoid
// creating multiple connections on rapid invocations.
declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
}

const cached = global._mongooseCache ?? { conn: null, promise: null };
global._mongooseCache = cached;

export async function connectDB() {
  if (cached.conn) return cached.conn;

  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI environment variable is not set');

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).then(m => m);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
