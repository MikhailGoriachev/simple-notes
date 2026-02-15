import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { noteCollectionMock } from "../../../mocks/note.mock";

import {
  NoteFindOneRequest,
  NoteFindOneUseCase,
} from "@/modules/note/application/use-cases/note.find-one.use-case";

describe("NoteFindOneUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: NoteFindOneUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new NoteFindOneUseCase(container.cradle);
  });

  it("should return note", async () => {
    const { noteRepository } = container.cradle;

    const note = noteCollectionMock[0];

    const request: NoteFindOneRequest = {
      noteId: note.id,
    };

    const result = await useCase.execute(request);

    expect(result).toBeDefined();
    expect(result?.id).toBe(note.id);
    expect(noteRepository.findOne).toHaveBeenCalledWith({
      id: result?.id,
    });
  });

  it("should return undefined", async () => {
    const { noteRepository } = container.cradle;

    (noteRepository.findOne as any).mockResolvedValue(undefined);

    const request: NoteFindOneRequest = { noteId: noteCollectionMock[0].id };

    const result = await useCase.execute(request);

    expect(result).toBe(undefined);
    expect(noteRepository.findOne).toHaveBeenCalledWith({
      id: request.noteId,
    });
  });
});
