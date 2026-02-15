import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import {
  newUserPassword,
  newUserRefreshToken,
  usersCollectionMock,
} from "../../../mocks/user.mock";

import { UserNotFoundException } from "@/modules/user/domain/errors/user.errors";
import { UserUpdateRefreshTokenUseCase } from "@/modules/user/application/use-cases/user.update-refresh-token.use-case";

describe("UserUpdateRefreshTokenUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: UserUpdateRefreshTokenUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new UserUpdateRefreshTokenUseCase(container.cradle);
  });

  it("should successful update user refresh token", async () => {
    const { userRepository } = container.cradle;

    const user = usersCollectionMock[0];

    (userRepository.findOne as any).mockResolvedValue(user);
    (userRepository.updateRefreshToken as any).mockResolvedValue({
      ...user,
      refreshToken: newUserRefreshToken,
    });

    const result = await useCase.execute({
      userId: user.id,
      refreshToken: newUserRefreshToken,
    });

    expect(result).toBeDefined();
    expect(result.id).toBe(user.id);
    expect(result.refreshToken).toBe(newUserRefreshToken);

    expect(userRepository.findOne).toHaveBeenCalled();
    expect(userRepository.updateRefreshToken).toHaveBeenCalledWith(
      expect.objectContaining({
        id: user.id,
        refreshToken: newUserRefreshToken,
      }),
    );
  });

  it("should throw UserNotFoundException if user does not exist", async () => {
    const { userRepository } = container.cradle;

    const { id } = usersCollectionMock[0];

    (userRepository.findOne as any).mockResolvedValue(null);
    (userRepository.updateRefreshToken as any).mockResolvedValue({
      ...usersCollectionMock[0],
      refreshToken: newUserRefreshToken,
    });

    expect(
      useCase.execute({
        userId: id,
        refreshToken: newUserPassword,
      }),
    ).rejects.toThrow(UserNotFoundException);

    expect(userRepository.findOne).toHaveBeenCalled();
    expect(userRepository.updateRefreshToken).not.toHaveBeenCalled();
  });
});
