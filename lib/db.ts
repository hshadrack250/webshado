import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/webshado';

if (!MONGO_URI) {
  throw new Error('Please define MONGODB_URI in .env.local');
}

declare global {
  var mongooseConn: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}

const cached = global.mongooseConn || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGO_URI, { dbName: 'webshado' });
  }
  cached.conn = await cached.promise;
  global.mongooseConn = cached;
  return cached.conn;
}
