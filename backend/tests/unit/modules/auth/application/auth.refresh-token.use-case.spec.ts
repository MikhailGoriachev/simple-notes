import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { usersCollectionMock } from "../../../mocks/user.mock";

import { AuthRefreshTokenUseCase } from "@/modules/auth/application/auth.refresh-token.use-case";
import {
  AuthTokenExpiredException,
  AuthUnauthorizedException,
} from "@/modules/auth/domain/errors/auth.errors";

describe("AuthRefreshTokenCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: AuthRefreshTokenUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new AuthRefreshTokenUseCase(container.cradle);
  });

  it("should update refresh token", async () => {
    const { jwtService } = container.cradle;

    const { id, refreshToken } = usersCollectionMock[0];

    (jwtService as any).verifyToken = vi.fn(() => ({
      sub: id,
    }));

    const result = await useCase.execute({ refreshToken: refreshToken! });

    expect(result).toBeDefined();
  });

  it("should throw AuthUnauthorizedException", async () => {
    const { refreshToken } = usersCollectionMock[0];

    await expect(
      useCase.execute({ refreshToken: refreshToken! }),
    ).rejects.toThrow(AuthUnauthorizedException);
  });

  it("should throw AuthTokenExpiredException", async () => {
    const { jwtService } = container.cradle;

    (jwtService as any).verifyToken = vi.fn(() => ({
      sub: usersCollectionMock[0].id,
    }));

    expect(useCase.execute({ refreshToken: "invalid_token" })).rejects.toThrow(
      AuthTokenExpiredException,
    );
  });

  it("should throw AuthTokenExpiredException", async () => {
    const { jwtService, userWithRefreshTokenFindOneUseCase } = container.cradle;

    const { id: sub, refreshToken } = usersCollectionMock[0];

    (jwtService as any).verifyToken = vi.fn(() => ({
      sub,
    }));

    (userWithRefreshTokenFindOneUseCase.execute as any) = vi.fn(undefined);

    expect(useCase.execute({ refreshToken: refreshToken! })).rejects.toThrow(
      AuthTokenExpiredException,
    );
  });
});
