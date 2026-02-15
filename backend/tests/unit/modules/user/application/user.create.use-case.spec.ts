import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { newUserPassword, usersCollectionMock } from "../../../mocks/user.mock";

import { UserAlreadyExistsException } from "@/modules/user/domain/errors/user.errors";
import { UserCreateUseCase } from "@/modules/user/application/use-cases/user.create.use-case";

describe("UserCreateUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: UserCreateUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new UserCreateUseCase(container.cradle);
  });

  it("should successful create user", async () => {
    const { userRepository, hashService } = container.cradle;

    (userRepository.findOne as any).mockResolvedValue(null);

    const { email, name } = usersCollectionMock[0];

    const result = await useCase.execute({
      email,
      name,
      password: newUserPassword,
    });

    expect(result).toBeDefined();
    expect(hashService.hash).toHaveBeenCalled();
  });

  it("should throw UserAlreadyExistsException if email is already taken", async () => {
    const { userRepository, hashService } = container.cradle;

    const user = usersCollectionMock[0];

    (userRepository.findOne as any).mockResolvedValue(user);

    const { email, name } = user;

    await expect(
      useCase.execute({
        email,
        name,
        password: "password",
      }),
    ).rejects.toThrow(UserAlreadyExistsException);

    expect(hashService.hash).not.toHaveBeenCalled();
    expect(userRepository.create).not.toHaveBeenCalled();
  });
});
