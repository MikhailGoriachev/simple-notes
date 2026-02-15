import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { AuthRegistryUseCase } from "../../application/auth.registry.use-case";
import { AuthRegistryRequestDto } from "../schemas/auth.registry.schema";
import { AuthUserDataResponseDto } from "../schemas/auth.schema";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";

export interface AuthProfileRoute extends RouteGenericInterface {
  Body: AuthRegistryRequestDto;
  Reply: AuthUserDataResponseDto;
}

export class AuthRegistryController {
  private readonly authRegistryUseCase: AuthRegistryUseCase;

  constructor({ authRegistryUseCase }: IAppCradle) {
    this.authRegistryUseCase = authRegistryUseCase;
  }

  public async registry(
    request: ApiRequest<AuthProfileRoute>,
    reply: ApiReply<AuthProfileRoute>
  ) {
    const result = await this.authRegistryUseCase.execute(request.body);

    return reply.status(201).send(result);
  }
}
