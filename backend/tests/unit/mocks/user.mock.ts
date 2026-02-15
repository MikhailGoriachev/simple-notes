
import { asValue } from "awilix";
import { vi } from "vitest";

import { accessTokenMock, refreshTokenMock } from "./jwt.mock";

import { UserEntity } from "@/modules/user/domain/entities/user.entity";


export const usersCollectionMock = [
  new UserEntity({
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    hashedPassword:
      "$2a$10$JdGubqi6sORfPcDlOe45CO/wAwwASBiwZYFmjqxXz3nCxpNGeDVb.",
    createdAt: new Date(),
    refreshToken: "refresh_token",
  }),
  new UserEntity({
    id: "2",
    name: "Jane Doe",
    email: "jane@example.com",
    hashedPassword:
      "$2a$10$JdGubqi6sORfPcDlOe45CO/wAwwASBiwZYFmjqxXz3nCxpNGeDVb.",
    createdAt: new Date(),
    refreshToken: "refresh_token",
  }),
];

export const userFindManyMock = {
  data: usersCollectionMock,
  total: 2,
  page: 1,
  limit: 10,
};

export const newUserToken = "new_token";
export const newUserPassword = "new_password";
export const newUserRefreshToken = "new_refresh_token";
export const newUserName = "new_name";

export const userMock = {
  userRepository: asValue({
    findMany: vi.fn().mockResolvedValue(userFindManyMock),
    findOne: vi.fn().mockResolvedValue(usersCollectionMock[0]),
    create: vi.fn().mockResolvedValue(usersCollectionMock[0]),
    update: vi.fn().mockResolvedValue(usersCollectionMock[0]),
    updatePassword: vi.fn().mockResolvedValue(usersCollectionMock[0]),
    updateRefreshToken: vi.fn().mockResolvedValue({
      ...usersCollectionMock[0],
      refreshToken: newUserToken,
    }),
    delete: vi.fn().mockResolvedValue(usersCollectionMock[0]),
  }),

  userFindOneUseCase: asValue({
    execute: vi.fn().mockResolvedValue(usersCollectionMock[0]),
  }),

  userWithHashedPasswordFindOneUseCase: asValue({
    execute: vi.fn().mockResolvedValue({
      ...usersCollectionMock[0],
      hashedPassword: "hashed_password",
    }),
  }),

  userUpdateRefreshTokenUseCase: asValue({
    execute: vi.fn().mockResolvedValue({
      ...usersCollectionMock[0],
      refreshToken: "refresh_token",
    }),
  }),

  userWithRefreshTokenFindOneUseCase: asValue({
    execute: vi.fn().mockResolvedValue({
      ...usersCollectionMock[0],
      refreshToken: "refresh_token",
    }),
  }),

  userCreateUseCase: asValue({
    execute: vi.fn().mockResolvedValue({
      user: usersCollectionMock[0],
      accessToken: accessTokenMock,
      refreshToken: refreshTokenMock,
    }),
  }),

  userUpdatePasswordUseCase: asValue({
    execute: vi.fn().mockResolvedValue(usersCollectionMock[0]),
  }),
};
