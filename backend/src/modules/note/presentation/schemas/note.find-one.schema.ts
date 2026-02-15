import z from "zod";

export const NoteFindOneRequestSchema = z.object({
  noteId: z.uuid(),
});

export type NoteFindOneRequestDto = z.infer<typeof NoteFindOneRequestSchema>;
