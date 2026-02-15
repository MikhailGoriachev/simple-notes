import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import {
  IUserRepository,
  IUserWithRefreshTokenResponse,
} from "../../domain/interfaces/user.interface";
import { IUserWithRefreshTOkenFindOneUseCase } from "../../domain/interfaces/user.use-cases";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserWithRefreshTokenFindOneRequest = {
  userId?: string;
  email?: string;
};

export type UserWithRefreshTokenFindOneResponse =
  | IUserWithRefreshTokenResponse
  | undefined;

export class UserWithRefreshTokenFindOneUseCase
  extends BaseUseCase<
    UserWithRefreshTokenFindOneRequest,
    UserWithRefreshTokenFindOneResponse
  >
  implements IUserWithRefreshTOkenFindOneUseCase
{
  private readonly userRepository: IUserRepository;
  private readonly userMapper: UserMapper;

  constructor({ userRepository, userMapper }: IAppCradle) {
    super();

    this.userRepository = userRepository;
    this.userMapper = userMapper;
  }

  async execute(
    request: UserWithRefreshTokenFindOneRequest,
  ): Promise<UserWithRefreshTokenFindOneResponse> {
    const { userId, email } = request;

    const existsItem = await this.userRepository.findOne({
      id: userId,
      email,
    });

    return existsItem
      ? this.userMapper.toResponseWithRefreshToken(existsItem)
      : undefined;
  }
}
