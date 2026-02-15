import { IAppCradle } from "../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../common/use-case/base-use-case";
import { IUserResponse } from "../../user/domain/interfaces/user.interface";
import {
  AuthTokenExpiredException,
  AuthUnauthorizedException,
} from "../domain/errors/auth.errors";
import { IJwtService } from "../domain/interfaces/auth.jwt.service.interfaces";

import {
  IUserFindOneUseCase,
  IUserUpdateRefreshTokenUseCase,
  IUserWithRefreshTOkenFindOneUseCase,
} from "@/modules/user/domain/interfaces/user.use-cases";

export type AuthRefreshTokenRequest = {
  refreshToken: string;
};

export type AuthRefreshTokenResponse = {
  user: IUserResponse;
  accessToken: string;
  refreshToken: string;
};

export class AuthRefreshTokenUseCase extends BaseUseCase<
  AuthRefreshTokenRequest,
  AuthRefreshTokenResponse
> {
  private readonly jwtService: IJwtService;
  private readonly userWithRefreshTokenFindOneUseCase: IUserWithRefreshTOkenFindOneUseCase;
  private readonly userUpdateRefreshTokenUseCase: IUserUpdateRefreshTokenUseCase;
  private readonly userFindOneUseCase: IUserFindOneUseCase;

  constructor({
    jwtService,
    userWithRefreshTokenFindOneUseCase,
    userUpdateRefreshTokenUseCase,
    userFindOneUseCase,
  }: IAppCradle) {
    super();
    this.jwtService = jwtService;
    this.userWithRefreshTokenFindOneUseCase =
      userWithRefreshTokenFindOneUseCase;
    this.userUpdateRefreshTokenUseCase = userUpdateRefreshTokenUseCase;
    this.userFindOneUseCase = userFindOneUseCase;
  }

  public async execute(
    params: AuthRefreshTokenRequest,
  ): Promise<AuthRefreshTokenResponse> {
    const payload = this.jwtService.verifyToken(params.refreshToken);

    if (!payload) {
      throw new AuthUnauthorizedException();
    }

    const user = await this.userWithRefreshTokenFindOneUseCase.execute({
      userId: payload.sub,
    });

    if (!user || user.refreshToken !== params.refreshToken) {
      throw new AuthTokenExpiredException();
    }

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
