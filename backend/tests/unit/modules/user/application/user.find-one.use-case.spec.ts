import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { usersCollectionMock } from "../../../mocks/user.mock";

import {
  UserFindOneRequest,
  UserFindOneUseCase,
} from "@/modules/user/application/use-cases/user.find-one.use-case";

describe("UserFindOneUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: UserFindOneUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new UserFindOneUseCase(container.cradle);
  });

  it("should return user", async () => {
    const { userRepository } = container.cradle;

    const user = usersCollectionMock[0];

    const request: UserFindOneRequest = {
      userId: user.id,
    };

    const result = await useCase.execute(request);

    expect(result).toBeDefined();
    expect(result?.id).toBe(user.id);
    expect(userRepository.findOne).toHaveBeenCalledWith({
      id: result?.id,
    });
  });

  it("should return undefined", async () => {
    const { userRepository } = container.cradle;

    (userRepository.findOne as any).mockResolvedValue(undefined);

    const request: UserFindOneRequest = { userId: usersCollectionMock[0].id };

    const result = await useCase.execute(request);

    expect(result).toBe(undefined);
    expect(userRepository.findOne).toHaveBeenCalledWith({
      id: request.userId,
    });
  });
});
