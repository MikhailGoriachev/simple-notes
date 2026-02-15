import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { newUserPassword, usersCollectionMock } from "../../../mocks/user.mock";

import { UserNotFoundException } from "@/modules/user/domain/errors/user.errors";
import { UserUpdatePasswordUseCase } from "@/modules/user/application/use-cases/user.update-password.use-case";

describe("UserUpdatePasswordUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: UserUpdatePasswordUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new UserUpdatePasswordUseCase(container.cradle);
  });

  it("should successful update password user", async () => {
    const { userRepository } = container.cradle;

    const { id } = usersCollectionMock[0];

    const result = await useCase.execute({
      userId: id,
      password: newUserPassword,
    });

    expect(result).toBeDefined();
    expect(result.id).toBe(id);
    expect(userRepository.updatePassword).toHaveBeenCalled();
  });

  it("should throw UserNotFoundException if user does not exist", async () => {
    const { userRepository } = container.cradle;

    const { id } = usersCollectionMock[0];

    (userRepository.findOne as any).mockResolvedValue(null);

    expect(
      useCase.execute({
        userId: id,
        password: newUserPassword,
      }),
    ).rejects.toThrow(UserNotFoundException);

    expect(userRepository.updatePassword).not.toHaveBeenCalled();
  });
});
