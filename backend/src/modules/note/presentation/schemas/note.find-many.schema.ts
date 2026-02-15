import z from "zod";

import {
  PaginationRequestSchema,
  PaginationResponseSchema,
} from "../../../../common/pagination/pagination.schema";
import { NoteResponseSchema } from "./note.schema";

export const NoteFindManyRequestSchema = PaginationRequestSchema.extend({
  title: z.string().optional(),
});

export type NoteFindManyRequestDto = z.infer<typeof NoteFindManyRequestSchema>;

export const NoteFindManyResponseSchema = PaginationResponseSchema.extend({
  data: z.array(NoteResponseSchema),
});
