import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { IHashService } from "../../../../common/services/hash/hash.service.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import { UserNotFoundException } from "../../domain/errors/user.errors";
import {
  IUserRepository,
  IUserResponse,
} from "../../domain/interfaces/user.interface";
import { IUserUpdatePasswordUseCase } from "../../domain/interfaces/user.use-cases";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserUpdatePasswordRequest = {
  userId: string;
  password: string;
};

export type UserUpdatePasswordResponse = IUserResponse;

export class UserUpdatePasswordUseCase
  extends BaseUseCase<UserUpdatePasswordRequest, UserUpdatePasswordResponse>
  implements IUserUpdatePasswordUseCase
{
  private readonly userRepository: IUserRepository;
  private readonly userMapper: UserMapper;
  private readonly hashService: IHashService;

  constructor({ userRepository, userMapper, hashService }: IAppCradle) {
    super();

    this.userRepository = userRepository;
    this.userMapper = userMapper;
    this.hashService = hashService;
  }

  async execute(
    request: UserUpdatePasswordRequest,
  ): Promise<UserUpdatePasswordResponse> {
    const { userId, password } = request;

    const existsItem = await this.userRepository.findOne({
      id: userId,
    });

    if (!existsItem) {
      throw new UserNotFoundException();
    }

    return this.userMapper.toResponse(
      await this.userRepository.updatePassword({
        id: userId,
        hashedPassword: await this.hashService.hash(password),
      }),
    )!;
  }
}
