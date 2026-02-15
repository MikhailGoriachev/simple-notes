import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import { UserNotFoundException } from "../../domain/errors/user.errors";
import {
  IUserRepository,
  IUserResponse,
} from "../../domain/interfaces/user.interface";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserDeleteRequest = {
  userId: string;
};

export type UserDeleteResponse = IUserResponse;

export class UserDeleteUseCase extends BaseUseCase<
  UserDeleteRequest,
  UserDeleteResponse
> {
  private readonly userRepository: IUserRepository;
  private readonly userMapper: UserMapper;

  constructor({ userRepository, userMapper }: IAppCradle) {
    super();

    this.userRepository = userRepository;
    this.userMapper = userMapper;
  }

  async execute(request: UserDeleteRequest): Promise<UserDeleteResponse> {
    const existsItem = await this.userRepository.findOne({
      id: request.userId,
    });

    if (!existsItem) {
      throw new UserNotFoundException();
    }

    return this.userMapper.toResponse(
      await this.userRepository.delete({ id: request.userId }),
    )!;
  }
}
