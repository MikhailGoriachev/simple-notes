import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import {
  BasePaginationQuery as BasePaginationRequest,
  BasePaginationResponse,
} from "../../../../common/pagination/pagination.base.pagination";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import {
  IUserRepository,
  IUserResponse,
} from "../../domain/interfaces/user.interface";
import { UserMapper } from "../../infrastructure/mappers/user.mapper";

export type UserFindManyRequest = BasePaginationRequest<{
  name?: string;
  email?: string;
}>;

export type UserFindManyResponse = BasePaginationResponse<IUserResponse>;

export class UserFindManyUseCase extends BaseUseCase<
  UserFindManyRequest,
  UserFindManyResponse
> {
  private readonly userRepository: IUserRepository;
  private readonly userMapper: UserMapper;

  constructor({ userRepository, userMapper }: IAppCradle) {
    super();

    this.userRepository = userRepository;
    this.userMapper = userMapper;
  }

  async execute(request: UserFindManyRequest): Promise<UserFindManyResponse> {
    return this.userRepository.findMany(request).then((items) => ({
      ...items,
      data: this.userMapper.toResponseMany(items.data)!,
    }));
  }
}
