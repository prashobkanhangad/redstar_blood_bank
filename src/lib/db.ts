import mongoose from 'mongoose'

type GlobalMongoose = typeof globalThis & {
  __redstarMongoose?: Promise<typeof mongoose>
}

function getUri(): string {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI is not set')
  }
  return uri
}

export async function connectDB(): Promise<typeof mongoose> {
  const uri = getUri()
  mongoose.set('strictQuery', true)
  mongoose.set('bufferCommands', false)

  if (mongoose.connection.readyState === 1) {
    return mongoose
  }

  const g = globalThis as GlobalMongoose

  // Drop stale/failed cache so cold starts and reconnects can retry.
  if (mongoose.connection.readyState === 0) {
    g.__redstarMongoose = undefined
  }

  if (!g.__redstarMongoose) {
    g.__redstarMongoose = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 10,
      })
      .then((conn) => {
        console.log(`MongoDB connected: ${conn.connection.name}`)
        return conn
      })
      .catch((err) => {
        g.__redstarMongoose = undefined
        throw err
      })
  }

  return g.__redstarMongoose
}
