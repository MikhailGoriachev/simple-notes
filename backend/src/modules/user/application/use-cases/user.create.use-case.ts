import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { IHashService } from "../../../../common/services/hash/hash.service.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import { UserAlreadyExistsException } from "../../domain/errors/user.errors";
import {
  IUserRepository,
  IUserResponse,
} from "../../domain/interfaces/user.interface";
import { IUserCreateUseCase } from "../../domain/interfaces/user.use-cases";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserCreateRequest = {
  name: string;
  email: string;
  password: string;
};

export type UserCreateResponse = IUserResponse;

export class UserCreateUseCase
  extends BaseUseCase<UserCreateRequest, UserCreateResponse>
  implements IUserCreateUseCase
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

  async execute(request: UserCreateRequest): Promise<UserCreateResponse> {
    const { email, name, password } = request;

    const existsUser = await this.userRepository.findOne({
      email: request.email,
    });

    if (existsUser) {
      throw new UserAlreadyExistsException();
    }

    return this.userMapper.toResponse(
      await this.userRepository.create({
        email,
        name,
        hashedPassword: await this.hashService.hash(password),
      }),
    )!;
  }
}
