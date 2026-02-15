import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import {
  newUserPassword,
  usersCollectionMock as userCollectionMock,
} from "../../../mocks/user.mock";

import {
  AuthRegistryUseCase,
} from "@/modules/auth/application/auth.registry.use-case";

describe("AuthRegistryUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: AuthRegistryUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new AuthRegistryUseCase(container.cradle);
  });

  it("should register user", async () => {
    const { email, name } = userCollectionMock[0];

    const result = await useCase.execute({
      email,
      name,
      password: newUserPassword,
    });

    expect(result).toBeDefined();
    expect(result?.user.email).toBe(email);
  });
});
