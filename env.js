import { z }  from "zod";

const dbUriSchema = z.string();
const portSchema = z.coerce.number().int().default(3000);

const schema = z.object({
    PORT: z.coerce.number().default(3000),
    DATABASE_URI: z.string()
})

let essentialCredentials = {};

try {
    essentialCredentials = schema.parse({
        PORT: process.env.PORT,
        DATABASE_URI: process.env.DATABASE_URI
    })
}
catch (err) {
    console.log(`Error: ${err}`)
}

export default essentialCredentials;