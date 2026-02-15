import z from "zod";


export const NoteDeleteRequestSchema = z.object({
  noteId: z.uuid(),
});

export type NoteDeleteRequestDto = z.infer<typeof NoteDeleteRequestSchema>;
