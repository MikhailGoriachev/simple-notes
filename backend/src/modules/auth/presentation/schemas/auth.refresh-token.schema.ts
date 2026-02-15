import z from "zod";


export const AuthRefreshTokenRequestSchema = z.object({
  refreshToken: z.string(),
});

export type AuthRefreshTokenRequestDto = z.infer<
  typeof AuthRefreshTokenRequestSchema
>;
