import { asValue, createContainer } from "awilix";
import { vi } from "vitest";

import { IAppCradle } from "../../../src/common/di/app.cradle.interface";
import { userMock } from "../mocks/user.mock";
import { noteMock } from "../mocks/note.mock";

import { JwtService } from "@/modules/auth/infrastructure/services/auth.jwt.service";
import { NoteMapper } from "@/modules/note/infrastructure/mappers/note.mapper";
import { UserMapper } from "@/modules/user/infrastructure/mappers/user.mapper";

export const createTestContainer = () => {
  const container = createContainer<IAppCradle>();

  container.register({
    ...userMock,
    ...noteMock,

    hashService: asValue({
      hash: vi.fn().mockResolvedValue("hashed_password"),
      compare: vi.fn(),
    }),

    jwtService: asValue(new JwtService()),

    noteMapper: asValue(new NoteMapper(container.cradle)),
    userMapper: asValue(new UserMapper(container.cradle)),
  });

  return container;
};
