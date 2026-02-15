import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { noteFindManyMock, noteCollectionMock } from "../../../mocks/note.mock";

import {
  NoteFindManyRequest,
  NoteFindManyUseCase,
} from "@/modules/note/application/use-cases/note.find-many.use-case";

describe("NoteFindManyUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: NoteFindManyUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new NoteFindManyUseCase(container.cradle);
  });

  it("should return a paginated list of notes", async () => {
    const { noteRepository } = container.cradle;

    const request: NoteFindManyRequest = {
      page: 1,
      limit: 10,
      filters: { title: "note" },
    };

    const result = await useCase.execute(request);

    expect(result).toBeDefined();
    expect(result.total).toBe(noteFindManyMock.total);
    expect(result.page).toBe(request.page);
    expect(result.limit).toBe(request.limit);
    expect(result.data).toHaveLength(noteFindManyMock.data.length);

    expect(result.data[0].id).toBe(noteCollectionMock[0].id);
    expect(noteRepository.findMany).toHaveBeenCalledWith(request);
  });

  it("should empty list of notes", async () => {
    const { noteRepository } = container.cradle;

    const emptyResponse = {
      data: [],
      page: 1,
      limit: 10,
      total: 0,
    };

    (noteRepository.findMany as any).mockResolvedValue(emptyResponse);

    const result = await useCase.execute({ page: 1, limit: 10, filters: {} });

    expect(result.data).toHaveLength(0);
    expect(result.total).toBe(0);
    expect(noteRepository.findMany).toHaveBeenCalled();
  });
});
