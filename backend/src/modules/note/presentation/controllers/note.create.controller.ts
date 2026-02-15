import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { NoteCreateUseCase } from "../../application/use-cases/note.create.use-case";
import { NoteResponseDto } from "../schemas/note.schema";
import { NoteCreateRequestDto } from "../schemas/note.create.schema";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";

interface NoteCreateRoute extends RouteGenericInterface {
  Body: NoteCreateRequestDto;
  Reply: NoteResponseDto;
}

export class NoteCreateController {
  private readonly noteCreateUseCase: NoteCreateUseCase;

  constructor({ noteCreateUseCase }: IAppCradle) {
    this.noteCreateUseCase = noteCreateUseCase;
  }

  public async create(
    request: ApiRequest<NoteCreateRoute>,
    reply: ApiReply<NoteCreateRoute>
  ) {
    const result = await this.noteCreateUseCase.execute({
      ...request.body,
      authorId: request.user!.id,
    });

    return reply.status(200).send(result);
  }
}
