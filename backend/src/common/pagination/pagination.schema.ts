import z from "zod";

export const PaginationRequestSchema = z.object({
  page: z.coerce.number().min(0),
  limit: z.coerce.number().min(1),
});

export type PaginationRequestDto = z.infer<typeof PaginationResponseSchema>;

export const PaginationResponseSchema = z.object({
  page: z.number().min(1),
  limit: z.number().min(1),
  total: z.number().min(0),
});

export type PaginationResponseDto = z.infer<typeof PaginationResponseSchema>;
