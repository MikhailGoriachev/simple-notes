import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import { NoteNotFoundException } from "../../domain/errors/note.errors";
import {
  INoteRepository,
  INoteResponse,
} from "../../domain/interfaces/note.interface";
import { NoteMapper } from "../../infrastructure/mappers/note.mapper";

export interface NoteDeleteRequest {
  authorId?: string;
  noteId: string;
}

export type NoteDeleteResponse = INoteResponse;

export class NoteDeleteUseCase extends BaseUseCase<
  NoteDeleteRequest,
  NoteDeleteResponse
> {
  private readonly noteRepository: INoteRepository;
  private readonly noteMapper: NoteMapper;

  constructor({ noteRepository, noteMapper }: IAppCradle) {
    super();

    this.noteRepository = noteRepository;
    this.noteMapper = noteMapper;
  }

  async execute(request: NoteDeleteRequest): Promise<NoteDeleteResponse> {
    const { noteId: id, authorId } = request;

    const existsNote = await this.noteRepository.findOne({
      id,
      authorId,
    });

    if (!existsNote) {
      throw new NoteNotFoundException();
    }

    return this.noteMapper.toResponse(
      await this.noteRepository.delete({ id }),
    )!;
  }
}
