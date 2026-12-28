import { z } from "zod";

const schema = z.object({
    PORT: z.coerce.number().int().min(1).max(65535).default(3000),
    DATABASE_URI: z.string().trim().min(1, "DATABASE_URI is required"),
});

const parsed = schema.safeParse({
    PORT: process.env.PORT,
    DATABASE_URI: process.env.DATABASE_URI,
});

if (!parsed.success) {
    console.error("Invalid environment variables:", parsed.error.flatten().fieldErrors);
    process.exit(1);
}

export default parsed.data;
