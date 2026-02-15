import { Repository } from "typeorm";

import { UserEntity } from "../../domain/entities/user.entity";
import {
  ICreateUserDto,
  IDeleteUserDto,
  IFindManyUserDto,
  IFindOneUserDto,
  IUserRepository,
  IUpdateUserDto,
  IUpdateRefreshToken,
  IUpdatePassword,
} from "../../domain/interfaces/user.interface";
import { UserMapper } from "../mappers/user.mapper";
import {
  BasePaginationQuery,
  BasePaginationResponse,
} from "../../../../common/pagination/pagination.base.pagination";
import { UserDatabaseEntity } from "../persistence/user.database.entity";
import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { UserNotFoundException } from "../../domain/errors/user.errors";

export class UserRepository implements IUserRepository {
  private readonly userMapper: UserMapper;
  private readonly userDatabaseRepository: Repository<UserDatabaseEntity>;

  constructor({ userMapper, userDatabaseRepository }: IAppCradle) {
    this.userMapper = userMapper;
    this.userDatabaseRepository = userDatabaseRepository;
  }

  public async findMany(
    params: BasePaginationQuery<IFindManyUserDto>,
  ): Promise<BasePaginationResponse<UserEntity>> {
    const queryBuilder = this.userDatabaseRepository.createQueryBuilder();

    if (params.filters.name) {
      queryBuilder.andWhere("name ILIKE :name", {
        name: `%${params.filters.name}%`,
      });
    }

    if (params.filters.email) {
      queryBuilder.andWhere("email ILIKE :email", {
        email: `%${params.filters.email}%`,
      });
    }

    const [data, total] = await queryBuilder
      .skip(params.limit * (params.page - 1))
      .take(params.limit)
      .getManyAndCount();

    return {
      data,
      page: params.page,
      limit: params.limit,
      total,
    };
  }

  public async findOne(
    params: IFindOneUserDto,
  ): Promise<UserEntity | undefined> {
    return this.userDatabaseRepository
      .createQueryBuilder()
      .where((builder) => {
        if (params.id) {
          builder.andWhere({ id: params.id });
        }
        if (params.email) {
          builder.andWhere({ email: params.email });
        }
      })
      .getOne()
      .then((user) => this.userMapper.toEntity(user));
  }

  public async create(params: ICreateUserDto): Promise<UserEntity> {
    const createdItem = this.userDatabaseRepository.create(params);

    return this.userDatabaseRepository
      .save(createdItem) //
      .then((user) => this.userMapper.toEntity(user)!);
  }

  public async update(params: IUpdateUserDto): Promise<UserEntity> {
    const { id, name } = params;

    const existsItem = await this.userDatabaseRepository.findOneByOrFail({
      id,
    });

    const updatedItem = this.userDatabaseRepository.merge(existsItem, {
      name,
    });

    const savedItem = await this.userDatabaseRepository.save(updatedItem);

    return this.userMapper.toEntity(savedItem)!;
  }

  public async updateRefreshToken(
    params: IUpdateRefreshToken,
  ): Promise<UserEntity> {
    const { id, refreshToken } = params;
    const existsItem = await this.userDatabaseRepository.findOneByOrFail({
      id,
    });

    const itemUpdated = this.userDatabaseRepository.merge(existsItem, {
      refreshToken,
    });

    const savedItem = await this.userDatabaseRepository.save(itemUpdated);

    return this.userMapper.toEntity(savedItem)!;
  }

  public async delete(params: IDeleteUserDto): Promise<UserEntity> {
    const { id } = params;

    const existsItem = await this.userDatabaseRepository
      .findOneByOrFail({ id }) //
      .then((item) => this.userMapper.toPersistence(item));

    if (!existsItem) {
      throw new UserNotFoundException();
    }

    await this.userDatabaseRepository.delete({ id });

    return this.userMapper.toEntity(existsItem)!;
  }

  public async updatePassword(params: IUpdatePassword): Promise<UserEntity> {
    const { id, hashedPassword } = params;

    const existsItem = await this.userDatabaseRepository.findOneByOrFail({
      id,
    });

    const updatedItem = await this.userDatabaseRepository.merge(existsItem, {
      hashedPassword,
    });

    const savedItem = await this.userDatabaseRepository.save(updatedItem);

    return this.userMapper.toEntity(savedItem)!;
  }
}
