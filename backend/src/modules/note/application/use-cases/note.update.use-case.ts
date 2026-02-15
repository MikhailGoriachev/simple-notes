import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import { NoteNotFoundException } from "../../domain/errors/note.errors";
import {
  INoteRepository,
  INoteResponse,
} from "../../domain/interfaces/note.interface";
import { NoteMapper } from "../../infrastructure/mappers/note.mapper";

export type NoteUpdateRequest = {
  authorId?: string;
  noteId: string;
  title?: string;
  content?: string;
};

export type NoteUpdateResponse = INoteResponse;

export class NoteUpdateUseCase extends BaseUseCase<
  NoteUpdateRequest,
  NoteUpdateResponse
> {
  private readonly noteRepository: INoteRepository;
  private readonly noteMapper: NoteMapper;

  constructor({ noteRepository, noteMapper }: IAppCradle) {
    super();

    this.noteRepository = noteRepository;
    this.noteMapper = noteMapper;
  }

  async execute(request: NoteUpdateRequest): Promise<NoteUpdateResponse> {
    const { authorId, noteId: id, title, content } = request;

    const existsItem = await this.noteRepository.findOne({
      id,
      authorId,
    });

    if (!existsItem) {
      throw new NoteNotFoundException();
    }

    return this.noteMapper.toResponse(
      await this.noteRepository.update({
        authorId,
        id,
        title,
        content,
      }),
    )!;
  }
}
