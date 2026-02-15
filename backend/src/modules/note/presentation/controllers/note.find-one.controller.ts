import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { NoteResponseDto } from "../schemas/note.schema";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { NoteFindOneUseCase } from "../../application/use-cases/note.find-one.use-case";
import { NoteFindOneRequestDto } from "../schemas/note.find-one.schema";
import { NoteNotFoundException } from "../../domain/errors/note.errors";

interface NoteFindOneRoute extends RouteGenericInterface {
  Params: NoteFindOneRequestDto;
  Reply: NoteResponseDto;
}

export class NoteFindOneController {
  private readonly noteFindOneUseCase: NoteFindOneUseCase;

  constructor({ noteFindOneUseCase }: IAppCradle) {
    this.noteFindOneUseCase = noteFindOneUseCase;
  }

  public async findOne(
    request: ApiRequest<NoteFindOneRoute>,
    reply: ApiReply<NoteFindOneRoute>,
  ) {
    const result = await this.noteFindOneUseCase.execute({
      ...request.params,
      authorId: request.user!.id,
    });

    if (!result) {
      throw new NoteNotFoundException();
    }

    return reply.status(200).send(result!);
  }
}
