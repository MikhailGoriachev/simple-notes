import z from "zod";

import { UserResponseSchema } from "../../../user/presentation/schemas/user.schema";

export const NoteResponseSchema = z.object({
  id: z.uuid(),
  title: z.string().max(120),
  content: z.string().max(5000),
  authorId: z.uuid(),
  author: UserResponseSchema.optional(),
  createdAt: z.date(),
  updatedAt: z.date().nullable(),
});

export type NoteResponseDto = z.infer<typeof NoteResponseSchema>;
