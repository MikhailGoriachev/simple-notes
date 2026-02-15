import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import {
  INoteRepository,
  INoteResponse,
} from "../../domain/interfaces/note.interface";
import { NoteMapper } from "../../infrastructure/mappers/note.mapper";

export type NoteFindOneRequest = {
  authorId?: string;
  noteId: string;
};

export type NoteFindOneResponse = INoteResponse | undefined;

export class NoteFindOneUseCase extends BaseUseCase<
  NoteFindOneRequest,
  NoteFindOneResponse
> {
  private readonly noteRepository: INoteRepository;
  private readonly noteMapper: NoteMapper;

  constructor({ noteRepository, noteMapper }: IAppCradle) {
    super();

    this.noteRepository = noteRepository;
    this.noteMapper = noteMapper;
  }

  async execute(request: NoteFindOneRequest): Promise<NoteFindOneResponse> {
    const { noteId: id } = request;

    return this.noteMapper.toResponse(
      await this.noteRepository.findOne({
        id,
      }),
    );
  }
}
