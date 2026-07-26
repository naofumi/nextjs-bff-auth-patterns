import "server-only"

/*
* Usage from server code:
* ```
* import {getRedis} from "@/app/lib/redis"
*
* const redis = await getRedis()
* await redis.set("hello", "world")
* const value = await redis.get("hello")
* ```
* */

import {createClient, type RedisClientType} from "redis"

const redisUrl = process.env.REDIS_URL

if (!redisUrl) {
  throw new Error("REDIS_URL is not set")
}

const globalForRedis = globalThis as typeof globalThis & {
  redisClient?: RedisClientType
  redisConnection?: Promise<RedisClientType>
}

const redisClient = globalForRedis.redisClient ?? createClient({url: redisUrl})

if (!globalForRedis.redisClient) {
  redisClient.on("error", (error) => {
    console.error("Redis client error", error)
  })

  globalForRedis.redisClient = redisClient
}

export async function getRedis() {
  if (!globalForRedis.redisConnection) {
    globalForRedis.redisConnection = redisClient.connect().then(() => redisClient)
  }

  return globalForRedis.redisConnection
}
