import z from "zod";


export const AuthLoginRequestSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(80),
});

export type AuthLoginRequestDto = z.infer<typeof AuthLoginRequestSchema>;
