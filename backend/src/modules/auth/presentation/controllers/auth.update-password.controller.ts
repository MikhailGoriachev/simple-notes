import { RouteGenericInterface } from "fastify";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { AuthUpdatePasswordUseCase } from "../../application/auth.update-password.use-case";
import { AuthUpdatePasswordRequestDto } from "../schemas/auth.update-password.schema";
import { UserResponseSchemaDto } from "../../../user/presentation/schemas/user.schema";

export interface AuthUpdatePasswordRoute extends RouteGenericInterface {
  Body: AuthUpdatePasswordRequestDto;
  Reply: UserResponseSchemaDto;
}

export class AuthUpdatePasswordController {
  private readonly authUpdatePasswordUseCase: AuthUpdatePasswordUseCase;

  constructor({ authUpdatePasswordUseCase }: IAppCradle) {
    this.authUpdatePasswordUseCase = authUpdatePasswordUseCase;
  }

  public async updatePassword(
    request: ApiRequest<AuthUpdatePasswordRoute>,
    reply: ApiReply<AuthUpdatePasswordRoute>,
  ) {
    const result = await this.authUpdatePasswordUseCase.execute({
      userId: request.user!.id,
      password: request.body.password,
    });

    return reply.status(200).send(result);
  }
}
