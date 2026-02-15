import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { AuthLoginUseCase } from "../../application/auth.login.use-case";
import { AuthLoginRequestDto } from "../schemas/auth.login.schema";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { AuthUserDataResponseDto } from "../schemas/auth.schema";

interface AuthLoginRoute extends RouteGenericInterface {
  Body: AuthLoginRequestDto;
  Reply: AuthUserDataResponseDto;
}

export class AuthLoginController {
  private readonly authLoginUseCase: AuthLoginUseCase;

  constructor({ authLoginUseCase }: IAppCradle) {
    this.authLoginUseCase = authLoginUseCase;
  }

  public async login(
    request: ApiRequest<AuthLoginRoute>,
    reply: ApiReply<AuthLoginRoute>,
  ) {
    const result = await this.authLoginUseCase.execute(request.body);

    return reply.status(200).send(result);
  }
}
