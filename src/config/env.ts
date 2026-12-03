import z from "zod";

const envSchema = z.object({
	JWT_TOKEN: z.string(),
	DATABASE_URL: z.string(),
	PORT: z.coerce.number().default(3030),
});

export const env = envSchema.parse(envSchema);
