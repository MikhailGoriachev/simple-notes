import { beforeEach, describe, expect, it, vi } from "vitest";

import { createTestContainer } from "../../../utils/test-container";
import {
  newNoteContent,
  newNoteTitle,
  noteCollectionMock,
} from "../../../mocks/note.mock";

import { NoteUpdateUseCase } from "@/modules/note/application/use-cases/note.update.use-case";
import { NoteNotFoundException } from "@/modules/note/domain/errors/note.errors";

describe("NoteUpdateUseCase", () => {
  let container: ReturnType<typeof createTestContainer>;
  let useCase: NoteUpdateUseCase;

  beforeEach(() => {
    vi.clearAllMocks();

    container = createTestContainer();

    useCase = new NoteUpdateUseCase(container.cradle);
  });

  it("should successful update note", async () => {
    const { noteRepository } = container.cradle;

    const note = noteCollectionMock[0];

    (noteRepository.update as any).mockResolvedValue({
      ...note,
      title: newNoteTitle,
      content: newNoteContent,
    });

    const { id } = note;

    const result = await useCase.execute({
      noteId: id,
      title: newNoteTitle,
      content: newNoteContent,
    });

    expect(result).toBeDefined();
    expect(result.id).toBe(id);
    expect(result.title).toBe(newNoteTitle);
    expect(result.content).toBe(newNoteContent);
    expect(noteRepository.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id,
        title: newNoteTitle,
        content: newNoteContent,
      }),
    );
  });

  it("should throw NoteNotFoundException if note does not exist", async () => {
    const { noteRepository } = container.cradle;

    const note = noteCollectionMock[0];

    (noteRepository.findOne as any).mockResolvedValue(null);
    (noteRepository.update as any).mockResolvedValue({
      ...note,
      title: newNoteTitle,
    });

    await expect(
      useCase.execute({
        noteId: note.id,
        title: newNoteTitle,
      }),
    ).rejects.toThrow(NoteNotFoundException);

    expect(noteRepository.findOne).toHaveBeenCalled();
    expect(noteRepository.update).not.toHaveBeenCalled();
  });
});
