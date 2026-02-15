import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { usersCollectionMock } from "../../../mocks/user.mock";

import {
  AuthLogoutUseCase,
} from "@/modules/auth/application/auth.logout.use-case";
import { UserNotFoundException } from "@/modules/user/domain/errors/user.errors";

describe("AuthLogoutUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: AuthLogoutUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new AuthLogoutUseCase(container.cradle);
  });

  it("should logout", async () => {
    const { userUpdateRefreshTokenUseCase } = container.cradle;

    const { id: userId } = usersCollectionMock[0];

    await useCase.execute({ userId });

    expect(userUpdateRefreshTokenUseCase.execute).toHaveBeenCalledWith({
      userId,
      refreshToken: null,
    });
  });

  it("should throw UserNotFoundException", async () => {
    const {
      userFindOneUseCase,
      userUpdateRefreshTokenUseCase, //
    } = container.cradle;

    (userFindOneUseCase.execute as any).mockResolvedValue(undefined);

    const { id: userId } = usersCollectionMock[0];

    await expect(
      useCase.execute({ userId }), //
    ).rejects.toThrow(UserNotFoundException);

    expect(userUpdateRefreshTokenUseCase.execute).not.toHaveBeenCalled();
  });
});
