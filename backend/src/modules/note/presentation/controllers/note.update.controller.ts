import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { NoteResponseDto } from "../schemas/note.schema";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { NoteUpdateRequestDto } from "../schemas/note.update.schema";
import { NoteUpdateUseCase } from "../../application/use-cases/note.update.use-case";

interface NoteUpdateRoute extends RouteGenericInterface {
  Params: { noteId: string };
  Body: NoteUpdateRequestDto;
  Reply: NoteResponseDto;
}

export class NoteUpdateController {
  private readonly noteUpdateUseCase: NoteUpdateUseCase;

  constructor({ noteUpdateUseCase }: IAppCradle) {
    this.noteUpdateUseCase = noteUpdateUseCase;
  }

  public async update(
    request: ApiRequest<NoteUpdateRoute>,
    reply: ApiReply<NoteUpdateRoute>
  ) {
    const result = await this.noteUpdateUseCase.execute({
      ...request.params,
      ...request.body,
      authorId: request.user!.id,
    });

    return reply.status(200).send(result);
  }
}
