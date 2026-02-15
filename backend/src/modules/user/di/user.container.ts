import { asClass, asValue } from "awilix";

import { AppDataSource } from "../../../common/database/datasource";
import { UserMapper } from "../infrastructure/mappers/user.mapper";
import { UserDatabaseEntity } from "../infrastructure/persistence/user.database.entity";
import { UserFindManyUseCase } from "../application/use-cases/user.find-many.use-case";
import { UserFindOneUseCase } from "../application/use-cases/user.find-one.use-case";
import { UserCreateUseCase } from "../application/use-cases/user.create.use-case";
import { UserUpdateUseCase } from "../application/use-cases/user.update.use-case";
import { UserDeleteUseCase } from "../application/use-cases/user.delete.use-case";
import { UserRepository } from "../infrastructure/repositories/user.repository";
import { UserWithRefreshTokenFindOneUseCase } from "../application/use-cases/user.with-refresh-token-find-one.use-case";
import { UserUpdateRefreshTokenUseCase } from "../application/use-cases/user.update-refresh-token.use-case";
import { UserUpdatePasswordUseCase } from "../application/use-cases/user.update-password.use-case";
import { UserWithHashedPasswordFindOneUseCase } from "../application/use-cases/user.with-hashed-password-find-one.use-case copy";

export const userModuleContainer = {
  userDatabaseRepository: asValue(
    AppDataSource.getRepository(UserDatabaseEntity),
  ),

  userRepository: asClass(UserRepository).singleton(),
  userMapper: asClass(UserMapper).singleton(),

  userFindManyUseCase: asClass(UserFindManyUseCase).singleton(),
  userFindOneUseCase: asClass(UserFindOneUseCase).singleton(),
  userWithRefreshTokenFindOneUseCase: asClass(
    UserWithRefreshTokenFindOneUseCase,
  ).singleton(),
  userWithHashedPasswordFindOneUseCase: asClass(
    UserWithHashedPasswordFindOneUseCase,
  ).singleton(),
  userCreateUseCase: asClass(UserCreateUseCase).singleton(),
  userUpdateUseCase: asClass(UserUpdateUseCase).singleton(),
  userUpdatePasswordUseCase: asClass(UserUpdatePasswordUseCase).singleton(),
  userUpdateRefreshTokenUseCase: asClass(
    UserUpdateRefreshTokenUseCase,
  ).singleton(),
  userDeleteUseCase: asClass(UserDeleteUseCase).singleton(),
};
