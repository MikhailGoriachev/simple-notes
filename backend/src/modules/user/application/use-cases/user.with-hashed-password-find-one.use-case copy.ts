import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import {
  IUserRepository,
  IUserWithHashedPasswordResponse,
} from "../../domain/interfaces/user.interface";
import { IUserWithHashedPasswordFindOneUseCase } from "../../domain/interfaces/user.use-cases";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserWithHashedPasswordFindOneRequest = {
  userId?: string;
  email?: string;
};

export type UserWithHashedPasswordFindOneResponse =
  | IUserWithHashedPasswordResponse
  | undefined;

export class UserWithHashedPasswordFindOneUseCase
  extends BaseUseCase<
    UserWithHashedPasswordFindOneRequest,
    UserWithHashedPasswordFindOneResponse
  >
  implements IUserWithHashedPasswordFindOneUseCase
{
  private readonly userRepository: IUserRepository;
  private readonly userMapper: UserMapper;

  constructor({ userRepository, userMapper }: IAppCradle) {
    super();

    this.userRepository = userRepository;
    this.userMapper = userMapper;
  }

  async execute(
    request: UserWithHashedPasswordFindOneRequest,
  ): Promise<UserWithHashedPasswordFindOneResponse> {
    const { userId, email } = request;

    const existsItem = await this.userRepository.findOne({
      id: userId,
      email,
    });

    return existsItem
      ? this.userMapper.toResponseWithHashedPassword(existsItem)
      : undefined;
  }
}
