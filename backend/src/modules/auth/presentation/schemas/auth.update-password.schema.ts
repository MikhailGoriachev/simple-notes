import z from "zod";

export const AuthUpdatePasswordRequestSchema = z.object({
  password: z.string(),
});

export type AuthUpdatePasswordRequestDto = z.infer<
  typeof AuthUpdatePasswordRequestSchema
>;
