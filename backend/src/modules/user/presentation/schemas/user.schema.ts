import z from "zod";

export const UserResponseSchema = z.object({
  id: z.uuid(),
  name: z.string().max(120),
  email: z.email(),
});

export type UserResponseSchemaDto = z.infer<typeof UserResponseSchema>;
