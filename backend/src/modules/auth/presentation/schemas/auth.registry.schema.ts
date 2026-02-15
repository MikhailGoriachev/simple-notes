import z from "zod";


export const AuthRegistryRequestSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
});

export type AuthRegistryRequestDto = z.infer<typeof AuthRegistryRequestSchema>;
