import { IAppCradle } from "../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../common/use-case/base-use-case";

import {
  IUserFindOneUseCase,
  IUserUpdateRefreshTokenUseCase,
} from "@/modules/user/domain/interfaces/user.use-cases";
import { UserNotFoundException } from "@/modules/user/domain/errors/user.errors";

export type AuthLogoutRequest = {
  userId: string;
};

export class AuthLogoutUseCase extends BaseUseCase<AuthLogoutRequest, void> {
  private readonly userFindOneUseCase: IUserFindOneUseCase;
  private readonly userUpdateRefreshTokenUseCase: IUserUpdateRefreshTokenUseCase;

  constructor({
    userFindOneUseCase,
    userUpdateRefreshTokenUseCase,
  }: IAppCradle) {
    super();

    this.userFindOneUseCase = userFindOneUseCase;
    this.userUpdateRefreshTokenUseCase = userUpdateRefreshTokenUseCase;
  }

  public async execute(params: AuthLogoutRequest): Promise<void> {
    const { userId } = params;

    const existsItem = await this.userFindOneUseCase.execute({
      userId,
    });

    if (!existsItem) {
      throw new UserNotFoundException();
    }

    await this.userUpdateRefreshTokenUseCase.execute({
      userId,
      refreshToken: null,
    });
  }
}
