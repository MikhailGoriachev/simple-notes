import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { noteCollectionMock } from "../../../mocks/note.mock";

import { NoteCreateUseCase } from "@/modules/note/application/use-cases/note.create.use-case";

describe("NoteCreateUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: NoteCreateUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new NoteCreateUseCase(container.cradle);
  });

  it("should successful create note", async () => {
    const { noteRepository } = container.cradle;

    (noteRepository.findOne as any).mockResolvedValue(null);

    const result = await useCase.execute(noteCollectionMock[0]);

    expect(result).toBeDefined();
  });
});
