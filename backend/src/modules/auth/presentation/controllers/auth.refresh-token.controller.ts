import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { AuthRefreshTokenUseCase } from "../../application/auth.refresh-token.use-case";
import { AuthUserDataResponseDto } from "../schemas/auth.schema";
import { AuthRefreshTokenRequestDto } from "../schemas/auth.refresh-token.schema";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";

export interface AuthProfileRoute extends RouteGenericInterface {
  Body: AuthRefreshTokenRequestDto;
  Reply: AuthUserDataResponseDto;
}

export class AuthRefreshTokenController {
  private readonly authRefreshTokenUseCase: AuthRefreshTokenUseCase;

  constructor({ authRefreshTokenUseCase }: IAppCradle) {
    this.authRefreshTokenUseCase = authRefreshTokenUseCase;
  }

  public async refresh(
    request: ApiRequest<AuthProfileRoute>,
    reply: ApiReply<AuthProfileRoute>,
  ) {
    const result = await this.authRefreshTokenUseCase.execute(request.body);

    return reply.status(200).send(result);
  }
}
