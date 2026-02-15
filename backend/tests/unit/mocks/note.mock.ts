import { asValue } from "awilix";
import { vi } from "vitest";

import { usersCollectionMock } from "./user.mock";

import { NoteEntity } from "@/modules/note/domain/entities/note.entity";

export const noteCollectionMock = [
  new NoteEntity({
    id: "note-1",
    title: "First Note",
    content: "Content of the first note",
    authorId: usersCollectionMock[0].id,
    author: usersCollectionMock[0],
    createdAt: new Date(),
  }),
  new NoteEntity({
    id: "note-2",
    title: "Second Note",
    content: "Content of the second note",
    authorId: usersCollectionMock[0].id,
    author: usersCollectionMock[0],
    createdAt: new Date(),
  }),
];

export const noteFindManyMock = {
  data: noteCollectionMock,
  total: 2,
  page: 1,
  limit: 10,
};

export const newNoteTitle = "Updated Note Title";
export const newNoteContent = "Updated content for the note";

export const noteMock = {
  noteRepository: asValue({
    findMany: vi.fn().mockResolvedValue(noteFindManyMock),
    findOne: vi.fn().mockResolvedValue(noteCollectionMock[0]),
    create: vi.fn().mockResolvedValue(noteCollectionMock[0]),
    update: vi.fn().mockResolvedValue({
      ...noteCollectionMock[0],
      title: newNoteTitle,
      content: newNoteContent,
    }),
    delete: vi.fn().mockResolvedValue(noteCollectionMock[0]),
  }),
};
