import z from "zod"
import "dotenv/config"


const envShema = z.object({
    NODE_ENV: z.enum([
        "development",
        "production",
        "test"
    ]),
    PORT: z.coerce.number().int().min(1024).max(65535).default(3000),
    LOG_LEVEL: z.enum([
        "trace",
        "debug",
        "info",
        "warn",
        "error"
    ])
})

const parseEnv = envShema.safeParse(process.env)

if (!parseEnv.success) {
    console.error("Invalid environment variables")
    console.error(z.prettifyError(parseEnv.error))
    process.exit(1)
}

export const env = parseEnv.data
