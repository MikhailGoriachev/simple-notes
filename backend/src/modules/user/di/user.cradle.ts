import { Repository } from "typeorm";

import { UserDatabaseEntity } from "../infrastructure/persistence/user.database.entity";
import { UserMapper } from "../infrastructure/mappers/user.mapper";
import { IUserRepository } from "../domain/interfaces/user.interface";
import { UserFindManyUseCase } from "../application/use-cases/user.find-many.use-case";
import { UserUpdateUseCase } from "../application/use-cases/user.update.use-case";
import { UserDeleteUseCase } from "../application/use-cases/user.delete.use-case";
import {
  IUserCreateUseCase,
  IUserFindOneUseCase,
  IUserUpdatePasswordUseCase,
  IUserUpdateRefreshTokenUseCase,
  IUserWithHashedPasswordFindOneUseCase,
  IUserWithRefreshTOkenFindOneUseCase,
} from "../domain/interfaces/user.use-cases";

export interface IUserCradle {
  userDatabaseRepository: Repository<UserDatabaseEntity>;

  userMapper: UserMapper;
  userRepository: IUserRepository;

  userFindManyUseCase: UserFindManyUseCase;
  userFindOneUseCase: IUserFindOneUseCase;
  userWithHashedPasswordFindOneUseCase: IUserWithHashedPasswordFindOneUseCase;
  userWithRefreshTokenFindOneUseCase: IUserWithRefreshTOkenFindOneUseCase;
  userCreateUseCase: IUserCreateUseCase;
  userUpdateUseCase: UserUpdateUseCase;
  userUpdatePasswordUseCase: IUserUpdatePasswordUseCase;
  userUpdateRefreshTokenUseCase: IUserUpdateRefreshTokenUseCase;
  userDeleteUseCase: UserDeleteUseCase;
}
