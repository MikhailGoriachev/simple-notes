import { IAppCradle } from "../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../common/use-case/base-use-case";
import { IUserResponse } from "../../user/domain/interfaces/user.interface";
import { IJwtService } from "../domain/interfaces/auth.jwt.service.interfaces";

import {
  IUserCreateUseCase,
  IUserFindOneUseCase,
  IUserUpdateRefreshTokenUseCase,
} from "@/modules/user/domain/interfaces/user.use-cases";

export type AuthRegistryRequest = {
  name: string;
  email: string;
  password: string;
};

export type AuthRegistryResponse = {
  user: IUserResponse;
  accessToken: string;
  refreshToken: string;
};

export class AuthRegistryUseCase extends BaseUseCase<
  AuthRegistryRequest,
  AuthRegistryResponse
> {
  private readonly jwtService: IJwtService;
  private readonly userCreateUseCase: IUserCreateUseCase;
  private readonly userUpdateRefreshTokenUseCase: IUserUpdateRefreshTokenUseCase;
  private readonly userFindOneUseCase: IUserFindOneUseCase;

  constructor({
    jwtService,
    userCreateUseCase,
    userUpdateRefreshTokenUseCase,
    userFindOneUseCase,
  }: IAppCradle) {
    super();

    this.jwtService = jwtService;
    this.userCreateUseCase = userCreateUseCase;
    this.userUpdateRefreshTokenUseCase = userUpdateRefreshTokenUseCase;
    this.userFindOneUseCase = userFindOneUseCase;
  }

  public async execute(
    params: AuthRegistryRequest,
  ): Promise<AuthRegistryResponse> {
    const user = await this.userCreateUseCase.execute(params);

    const tokens = this.jwtService.generateTokens({
      sub: user.id,
      email: user.email,
    });

    await this.userUpdateRefreshTokenUseCase.execute({
      userId: user.id,
      refreshToken: tokens.refreshToken,
    });

    return {
      user: (await this.userFindOneUseCase.execute({ userId: user.id }))!,
      ...tokens,
    };
  }
}
