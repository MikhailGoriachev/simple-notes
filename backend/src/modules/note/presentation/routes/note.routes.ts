import { FastifyInstance } from "fastify";

import { container } from "../../../../common/di/app.cradle.container";
import { NoteCreateRequestSchema } from "../schemas/note.create.schema";
import { NoteResponseSchema } from "../schemas/note.schema";
import {
  NoteUpdateRequestBodySchema,
  NoteUpdateRequestParamsSchema,
} from "../schemas/note.update.schema";
import {
  NoteFindManyRequestSchema,
  NoteFindManyResponseSchema,
} from "../schemas/note.find-many.schema";
import { NoteFindOneRequestSchema } from "../schemas/note.find-one.schema";
import { authGuard } from "../../../auth/infrastructure/guards/auth.guard";
import { NoteDeleteRequestSchema } from "../schemas/note.delete.schema";

export async function noteRoutes(fastify: FastifyInstance) {
  const {
    noteFindManyController,
    noteFindOneController,
    noteCreateController,
    noteUpdateController,
    noteDeleteController,
  } = container.cradle;

  fastify.get(
    "/",
    {
      preHandler: [authGuard],
      schema: {
        querystring: NoteFindManyRequestSchema,
        response: {
          201: NoteFindManyResponseSchema,
        },
      },
    },
    noteFindManyController.findMany.bind(noteFindManyController),
  );

  fastify.get(
    "/:noteId",
    {
      preHandler: [authGuard],
      schema: {
        params: NoteFindOneRequestSchema,
        response: {
          201: NoteFindManyRequestSchema,
        },
      },
    },
    noteFindOneController.findOne.bind(noteFindOneController),
  );

  fastify.post(
    "/",
    {
      preHandler: [authGuard],
      schema: {
        body: NoteCreateRequestSchema,
        response: {
          201: NoteResponseSchema,
        },
      },
    },
    noteCreateController.create.bind(noteCreateController),
  );

  fastify.put(
    "/:noteId",
    {
      preHandler: [authGuard],
      schema: {
        params: NoteUpdateRequestParamsSchema,
        body: NoteUpdateRequestBodySchema,
        response: {
          200: NoteResponseSchema,
        },
      },
    },
    noteUpdateController.update.bind(noteUpdateController),
  );

  fastify.delete(
    "/:noteId",
    {
      preHandler: [authGuard],
      schema: {
        params: NoteDeleteRequestSchema,
        response: {
          200: NoteResponseSchema,
        },
      },
    },
    noteDeleteController.delete.bind(noteDeleteController),
  );
}
