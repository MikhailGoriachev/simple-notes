import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { NoteFindManyRequestDto } from "../schemas/note.find-many.schema";
import {
  NoteFindManyResponse,
  NoteFindManyUseCase,
} from "../../application/use-cases/note.find-many.use-case";

interface NoteFindManyRoute extends RouteGenericInterface {
  Querystring: NoteFindManyRequestDto;
  Reply: NoteFindManyResponse;
}

export class NoteFindManyController {
  private readonly noteFindManyUseCase: NoteFindManyUseCase;

  constructor({ noteFindManyUseCase }: IAppCradle) {
    this.noteFindManyUseCase = noteFindManyUseCase;
  }

  public async findMany(
    request: ApiRequest<NoteFindManyRoute>,
    reply: ApiReply<NoteFindManyRoute>
  ) {
    const result = await this.noteFindManyUseCase.execute({
      ...request.query,
      filters: {
        title: request.query.title, //
        authorId: request.user!.id,
      },
    });

    return reply.status(200).send(result);
  }
}
