import z from "zod";


export const AuthProfileResponseSchema = z.object({
  id: z.uuid(),
  name: z.string().max(120),
  email: z.email(),
});

export type AuthProfileResponseDto = z.infer<typeof AuthProfileResponseSchema>;
