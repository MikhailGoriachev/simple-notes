import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { newUserName, usersCollectionMock } from "../../../mocks/user.mock";

import { UserNotFoundException } from "@/modules/user/domain/errors/user.errors";
import { UserUpdateUseCase } from "@/modules/user/application/use-cases/user.update.use-case";

describe("UserUpdateUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: UserUpdateUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new UserUpdateUseCase(container.cradle);
  });

  it("should successful update user", async () => {
    const { userRepository } = container.cradle;

    const user = usersCollectionMock[0];

    (userRepository.update as any).mockResolvedValue({
      ...user,
      name: newUserName,
    });

    const { id } = user;

    const result = await useCase.execute({
      userId: id,
      name: newUserName,
    });

    expect(result).toBeDefined();
    expect(result.name).toBe(newUserName);
    expect(result.id).toBe(id);
    expect(userRepository.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id,
        name: newUserName,
      }),
    );
  });

  it("should throw UserNotFoundException if user does not exist", async () => {
    const { userRepository } = container.cradle;

    const user = usersCollectionMock[0];

    (userRepository.findOne as any).mockResolvedValue(null);
    (userRepository.update as any).mockResolvedValue({
      ...user,
      name: newUserName,
    });

    const { id } = user;

    await expect(
      useCase.execute({
        userId: id,
        name: newUserName,
      }),
    ).rejects.toThrow(UserNotFoundException);

    expect(userRepository.findOne).toHaveBeenCalled();
    expect(userRepository.update).not.toHaveBeenCalled();
  });
});
