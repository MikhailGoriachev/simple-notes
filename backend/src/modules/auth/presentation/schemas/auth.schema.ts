import z from "zod";

import { UserResponseSchema } from "../../../user/presentation/schemas/user.schema";

export const AuthUserDataResponseSchema = z.object({
  user: UserResponseSchema,
  accessToken: z.string(),
  refreshToken: z.string(),
});

export type AuthUserDataResponseDto = z.infer<
  typeof AuthUserDataResponseSchema
>;
