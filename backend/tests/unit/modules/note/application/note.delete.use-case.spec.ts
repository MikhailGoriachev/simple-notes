import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import { noteCollectionMock } from "../../../mocks/note.mock";

import { NoteDeleteUseCase } from "@/modules/note/application/use-cases/note.delete.use-case";
import { NoteNotFoundException } from "@/modules/note/domain/errors/note.errors";

describe("NoteDeleteUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: NoteDeleteUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new NoteDeleteUseCase(container.cradle);
  });

  it("should successful delete note", async () => {
    const { noteRepository } = container.cradle;

    const result = await useCase.execute({
      noteId: noteCollectionMock[0].id,
    });

    expect(result).toBeDefined();
    expect(noteRepository.delete).toHaveBeenCalledWith({
      id: noteCollectionMock[0].id,
    });
  });

  it("should throw NoteNotFoundException if note does not exist", async () => {
    const { noteRepository } = container.cradle;

    (noteRepository.findOne as any).mockResolvedValue(null);

    await expect(
      useCase.execute({
        noteId: noteCollectionMock[0].id,
      }),
    ).rejects.toThrow(NoteNotFoundException);

    expect(noteRepository.delete).not.toHaveBeenCalled();
  });
});
