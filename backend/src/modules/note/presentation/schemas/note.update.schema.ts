import z from "zod";

export const NoteUpdateRequestParamsSchema = z.object({
  noteId: z.uuid(),
});

export type NoteFindOneRequestDto = z.infer<
  typeof NoteUpdateRequestParamsSchema
>;

export const NoteUpdateRequestBodySchema = z.object({
  title: z.string().max(120),
  content: z.string().max(5000),
});

export type NoteUpdateRequestDto = z.infer<typeof NoteUpdateRequestBodySchema>;
