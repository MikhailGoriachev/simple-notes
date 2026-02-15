import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { AuthLogoutUseCase } from "../../application/auth.logout.use-case";

export class AuthLogoutController {
  private readonly authLogoutUseCase: AuthLogoutUseCase;

  constructor({ authLogoutUseCase }: IAppCradle) {
    this.authLogoutUseCase = authLogoutUseCase;
  }

  public async updatePassword(request: ApiRequest, reply: ApiReply) {
    const result = await this.authLogoutUseCase.execute({
      userId: request.user!.id,
    });

    return reply.status(200).send(result);
  }
}
