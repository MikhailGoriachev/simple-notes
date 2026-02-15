import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { usersCollectionMock } from "../../../mocks/user.mock";

import { UserDeleteUseCase } from "@/modules/user/application/use-cases/user.delete.use-case";
import { UserNotFoundException } from "@/modules/user/domain/errors/user.errors";

describe("UserDeleteUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: UserDeleteUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new UserDeleteUseCase(container.cradle);
  });

  it("should successful delete user", async () => {
    const { userRepository } = container.cradle;

    const result = await useCase.execute({
      userId: usersCollectionMock[0].id,
    });

    expect(result).toBeDefined();
    expect(userRepository.delete).toHaveBeenCalled();
  });

  it("should throw UserNotFoundException if user does not exist", async () => {
    const { userRepository } = container.cradle;

    (userRepository.findOne as any).mockResolvedValue(null);

    await expect(
      useCase.execute({
        userId: usersCollectionMock[0].id,
      }),
    ).rejects.toThrow(UserNotFoundException);

    expect(userRepository.delete).not.toHaveBeenCalled();
  });
});
