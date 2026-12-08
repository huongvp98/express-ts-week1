import { env } from "./config/env.js"

console.log('🚀 Server config loaded:', {
    nodeEnv: env.NODE_ENV,
    port: env.PORT,
    logLevel: env.LOG_LEVEL,
})