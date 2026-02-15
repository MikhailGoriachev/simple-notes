import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { usersCollectionMock } from "../../../mocks/user.mock";

import {
  AuthLoginUseCase,
} from "@/modules/auth/application/auth.login.use-case";
import { AuthInvalidLoginOrPasswordException } from "@/modules/auth/domain/errors/auth.errors";

describe("AuthLoginUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: AuthLoginUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new AuthLoginUseCase(container.cradle);
  });

  it("should successful login", async () => {
    const { hashService } = container.cradle;

    (hashService.compare as any).mockResolvedValue(true);

    const user = usersCollectionMock[0];

    const password = "password";

    const { email } = user;

    const result = await useCase.execute({
      email,
      password,
    });

    expect(result).toBeDefined();
    expect(result?.accessToken).toBeDefined();
    expect(result?.refreshToken).toBeDefined();
  });

  it("should throw AuthInvalidLoginOrPasswordException", async () => {
    const { hashService } = container.cradle;

    (hashService.compare as any).mockResolvedValue(false);

    const user = usersCollectionMock[0];

    const password = "password";

    const { email } = user;

    expect(
      useCase.execute({
        email,
        password,
      }),
    ).rejects.toThrow(AuthInvalidLoginOrPasswordException);
  });

  it("should throw AuthInvalidLoginOrPasswordException", async () => {
    const { hashService, userWithHashedPasswordFindOneUseCase } =
      container.cradle;

    (hashService.compare as any).mockResolvedValue(true);
    (userWithHashedPasswordFindOneUseCase.execute as any).mockResolvedValue(
      undefined,
    );

    const user = usersCollectionMock[0];

    const password = "password";

    const { email } = user;

    expect(
      useCase.execute({
        email,
        password,
      }),
    ).rejects.throw(AuthInvalidLoginOrPasswordException);
  });
});
