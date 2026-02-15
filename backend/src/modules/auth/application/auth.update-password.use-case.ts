import { IAppCradle } from "../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../common/use-case/base-use-case";
import { IUserResponse } from "../../user/domain/interfaces/user.interface";

import { IUserUpdatePasswordUseCase } from "@/modules/user/domain/interfaces/user.use-cases";

export type AuthUpdatePasswordRequest = {
  userId: string;
  password: string;
};

export type AuthUpdatePasswordResponse = IUserResponse;

export class AuthUpdatePasswordUseCase extends BaseUseCase<
  AuthUpdatePasswordRequest,
  AuthUpdatePasswordResponse
> {
  private readonly userUpdatePasswordUseCase: IUserUpdatePasswordUseCase;

  constructor({ userUpdatePasswordUseCase }: IAppCradle) {
    super();

    this.userUpdatePasswordUseCase = userUpdatePasswordUseCase;
  }

  public async execute(
    params: AuthUpdatePasswordRequest,
  ): Promise<AuthUpdatePasswordResponse> {
    return this.userUpdatePasswordUseCase.execute(params);
  }
}
