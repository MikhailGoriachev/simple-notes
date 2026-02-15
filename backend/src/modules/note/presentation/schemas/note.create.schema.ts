import z from "zod";

export const NoteCreateRequestSchema = z.object({
  title: z.string().max(120),
  content: z.string().max(5000),
});

export type NoteCreateRequestDto = z.infer<typeof NoteCreateRequestSchema>;
