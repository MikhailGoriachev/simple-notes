import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import {
  userFindManyMock,
  usersCollectionMock,
} from "../../../mocks/user.mock";

import { UserFindManyUseCase } from "@/modules/user/application/use-cases/user.find-many.use-case";


describe("UserFindManyUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: UserFindManyUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new UserFindManyUseCase(container.cradle);
  });

  it("should return a paginated list of users", async () => {
    const { userRepository } = container.cradle;

    const request = {
      page: 1,
      limit: 10,
      filters: { name: "John" },
    };

    const result = await useCase.execute(request);

    expect(result).toBeDefined();
    expect(result.total).toBe(userFindManyMock.total);
    expect(result.page).toBe(request.page);
    expect(result.limit).toBe(request.limit);
    expect(result.data).toHaveLength(userFindManyMock.data.length);

    expect(result.data[0]).not.toHaveProperty("hashPassword");
    expect(result.data[0].email).toBe(usersCollectionMock[0].email);
    expect(userRepository.findMany).toHaveBeenCalledWith(request);
  });

  it("should empty list of users", async () => {
    const { userRepository } = container.cradle;

    const emptyResponse = {
      data: [],
      page: 1,
      limit: 10,
      total: 0,
    };

    (userRepository.findMany as any).mockResolvedValue(emptyResponse);

    const result = await useCase.execute({ page: 1, limit: 10, filters: {} });

    expect(result.data).toHaveLength(0);
    expect(result.total).toBe(0);
    expect(userRepository.findMany).toHaveBeenCalled();
  });
});
