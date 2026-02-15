import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { NoteResponseDto } from "../schemas/note.schema";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { NoteDeleteRequestDto } from "../schemas/note.delete.schema";
import { NoteDeleteUseCase } from "../../application/use-cases/note.delete.use-case";

interface NoteDeleteRoute extends RouteGenericInterface {
  Params: NoteDeleteRequestDto;
  Reply: NoteResponseDto;
}

export class NoteDeleteController {
  private readonly noteDeleteUseCase: NoteDeleteUseCase;

  constructor({ noteDeleteUseCase }: IAppCradle) {
    this.noteDeleteUseCase = noteDeleteUseCase;
  }

  public async delete(
    request: ApiRequest<NoteDeleteRoute>,
    reply: ApiReply<NoteDeleteRoute>
  ) {
    const result = await this.noteDeleteUseCase.execute({
      authorId: request.user!.id,
      noteId: request.params.noteId,
    });

    return reply.status(200).send(result);
  }
}
