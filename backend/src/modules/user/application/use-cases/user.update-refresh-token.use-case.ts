import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import { UserNotFoundException } from "../../domain/errors/user.errors";
import {
  IUserRepository,
  IUserWithRefreshTokenResponse,
} from "../../domain/interfaces/user.interface";
import { IUserUpdateRefreshTokenUseCase } from "../../domain/interfaces/user.use-cases";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserUpdateRefreshTokenRequest = {
  userId: string;
  refreshToken: string | null;
};

export type UserUpdateRefreshTokenResponse = IUserWithRefreshTokenResponse;

export class UserUpdateRefreshTokenUseCase
  extends BaseUseCase<
    UserUpdateRefreshTokenRequest,
    UserUpdateRefreshTokenResponse
  >
  implements IUserUpdateRefreshTokenUseCase
{
  private readonly userRepository: IUserRepository;
  private readonly userMapper: UserMapper;

  constructor({ userRepository, userMapper }: IAppCradle) {
    super();

    this.userRepository = userRepository;
    this.userMapper = userMapper;
  }

  async execute(
    request: UserUpdateRefreshTokenRequest,
  ): Promise<UserUpdateRefreshTokenResponse> {
    const existsItem = await this.userRepository.findOne({
      id: request.userId,
    });

    if (!existsItem) {
      throw new UserNotFoundException();
    }

    return this.userMapper.toResponseWithRefreshToken(
      await this.userRepository.updateRefreshToken({
        id: request.userId,
        refreshToken: request.refreshToken,
      }),
    )!;
  }
}
