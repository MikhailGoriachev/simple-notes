import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { newUserPassword, usersCollectionMock } from "../../../mocks/user.mock";



import { AuthUpdatePasswordUseCase } from "@/modules/auth/application/auth.update-password.use-case";

describe("AuthUpdatePasswordCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: AuthUpdatePasswordUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new AuthUpdatePasswordUseCase(container.cradle);
  });

  it("should update password", async () => {
    const { id: userId } = usersCollectionMock[0];

    const result = await useCase.execute({ userId, password: newUserPassword });

    expect(result).toBeDefined();
  });
});
