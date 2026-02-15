import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import {
  IUserRepository,
  IUserResponse,
} from "../../domain/interfaces/user.interface";
import { IUserFindOneUseCase } from "../../domain/interfaces/user.use-cases";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserFindOneRequest = {
  userId?: string;
  email?: string;
};

export type UserFindOneResponse = IUserResponse | undefined;

export class UserFindOneUseCase
  extends BaseUseCase<UserFindOneRequest, UserFindOneResponse>
  implements IUserFindOneUseCase
{
  private readonly userRepository: IUserRepository;
  private readonly userMapper: UserMapper;

  constructor({ userRepository, userMapper }: IAppCradle) {
    super();

    this.userRepository = userRepository;
    this.userMapper = userMapper;
  }

  async execute(request: UserFindOneRequest): Promise<UserFindOneResponse> {
    const { userId, email } = request;

    return this.userMapper.toResponse(
      await this.userRepository.findOne({
        id: userId,
        email,
      }),
    );
  }
}
