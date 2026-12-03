import z from "zod";

const envSchema = z.object({
	DB_URL: z.string(),
	JWT_TOKEN: z.string(),
	PORT: z.coerce.number().default(3030),
});

export const env = envSchema.parse(envSchema);
