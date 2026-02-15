import {
  UserCreateRequest,
  UserCreateResponse,
} from "../../application/use-cases/user.create.use-case";
import {
  UserFindOneRequest,
  UserFindOneResponse,
} from "../../application/use-cases/user.find-one.use-case";
import {
  UserUpdateRefreshTokenRequest,
  UserUpdateRefreshTokenResponse,
} from "../../application/use-cases/user.update-refresh-token.use-case";
import {
  UserWithHashedPasswordFindOneRequest,
  UserWithHashedPasswordFindOneResponse,
} from "../../application/use-cases/user.with-hashed-password-find-one.use-case copy";
import {
  UserWithRefreshTokenFindOneRequest,
  UserWithRefreshTokenFindOneResponse,
} from "../../application/use-cases/user.with-refresh-token-find-one.use-case";
import {
  UserUpdatePasswordRequest,
  UserUpdatePasswordResponse,
} from "../../application/use-cases/user.update-password.use-case";

import { BaseUseCase } from "@/common/use-case/base-use-case";

export interface IUserWithHashedPasswordFindOneUseCase extends BaseUseCase<
  UserWithHashedPasswordFindOneRequest,
  UserWithHashedPasswordFindOneResponse
> {}

export interface IUserUpdateRefreshTokenUseCase extends BaseUseCase<
  UserUpdateRefreshTokenRequest,
  UserUpdateRefreshTokenResponse
> {}

export interface IUserFindOneUseCase extends BaseUseCase<
  UserFindOneRequest,
  UserFindOneResponse
> {}

export interface IUserWithRefreshTOkenFindOneUseCase extends BaseUseCase<
  UserWithRefreshTokenFindOneRequest,
  UserWithRefreshTokenFindOneResponse
> {}

export interface IUserCreateUseCase extends BaseUseCase<
  UserCreateRequest,
  UserCreateResponse
> {}

export interface IUserUpdatePasswordUseCase extends BaseUseCase<
  UserUpdatePasswordRequest,
  UserUpdatePasswordResponse
> {}
