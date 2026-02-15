import { IAppCradle } from "../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../common/use-case/base-use-case";
import { IUserResponse } from "../../user/domain/interfaces/user.interface";
import { AuthInvalidLoginOrPasswordException } from "../domain/errors/auth.errors";
import { IJwtService } from "../domain/interfaces/auth.jwt.service.interfaces";

import { IHashService } from "@/common/services/hash/hash.service.interface";
import {
  IUserFindOneUseCase,
  IUserUpdateRefreshTokenUseCase,
  IUserWithHashedPasswordFindOneUseCase,
} from "@/modules/user/domain/interfaces/user.use-cases";

export type AuthLoginRequest = {
  email: string;
  password: string;
};

export type AuthLoginResponse = {
  user: IUserResponse;
  accessToken: string;
  refreshToken: string;
};

export class AuthLoginUseCase extends BaseUseCase<
  AuthLoginRequest,
  AuthLoginResponse
> {
  private readonly hashService: IHashService;
  private readonly jwtService: IJwtService;
  private readonly userWithHashedPasswordFindOneUseCase: IUserWithHashedPasswordFindOneUseCase;
  private readonly userUpdateRefreshTokenUseCase: IUserUpdateRefreshTokenUseCase;
  private readonly userFindOneUseCase: IUserFindOneUseCase;

  constructor({
    hashService,
    jwtService,
    userWithHashedPasswordFindOneUseCase,
    userUpdateRefreshTokenUseCase,
    userFindOneUseCase,
  }: IAppCradle) {
    super();

    this.hashService = hashService;
    this.jwtService = jwtService;
    this.userWithHashedPasswordFindOneUseCase =
      userWithHashedPasswordFindOneUseCase;
    this.userUpdateRefreshTokenUseCase = userUpdateRefreshTokenUseCase;
    this.userFindOneUseCase = userFindOneUseCase;
  }

  public async execute(params: AuthLoginRequest): Promise<AuthLoginResponse> {
    const { email, password } = params;
    const user = await this.userWithHashedPasswordFindOneUseCase.execute({
      email,
    });

    if (
      !user ||
      !(await this.hashService.compare(password, user.hashedPassword))
    ) {
      throw new AuthInvalidLoginOrPasswordException();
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
