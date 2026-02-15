import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import {
  INoteRepository,
  INoteResponse,
} from "../../domain/interfaces/note.interface";
import { NoteMapper } from "../../infrastructure/mappers/note.mapper";

export type NoteCreateRequest = {
  authorId: string;
  title: string;
  content: string;
};

export type NoteCreateResponse = INoteResponse;

export class NoteCreateUseCase extends BaseUseCase<
  NoteCreateRequest,
  NoteCreateResponse
> {
  private readonly noteRepository: INoteRepository;
  private readonly noteMapper: NoteMapper;

  constructor({ noteRepository, noteMapper }: IAppCradle) {
    super();

    this.noteRepository = noteRepository;
    this.noteMapper = noteMapper;
  }

  async execute(request: NoteCreateRequest): Promise<NoteCreateResponse> {
    return this.noteMapper.toResponse(
      await this.noteRepository.create(request)
    )!;
  }
}
