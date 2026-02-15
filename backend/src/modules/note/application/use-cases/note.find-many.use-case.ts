import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import {
  BasePaginationQuery as BasePaginationRequest,
  BasePaginationResponse,
} from "../../../../common/pagination/pagination.base.pagination";
import { BaseUseCase } from "../../../../common/use-case/base-use-case";
import {
  INoteRepository,
  INoteResponse,
} from "../../domain/interfaces/note.interface";
import { NoteMapper } from "../../infrastructure/mappers/note.mapper";

export type NoteFindManyRequest = BasePaginationRequest<{
  authorId?: string;
  title?: string;
}>;

export type NoteFindManyResponse = BasePaginationResponse<INoteResponse>;

export class NoteFindManyUseCase extends BaseUseCase<
  NoteFindManyRequest,
  NoteFindManyResponse
> {
  private readonly noteRepository: INoteRepository;
  private readonly noteMapper: NoteMapper;

  constructor({ noteRepository, noteMapper }: IAppCradle) {
    super();

    this.noteRepository = noteRepository;
    this.noteMapper = noteMapper;
  }

  async execute(request: NoteFindManyRequest): Promise<NoteFindManyResponse> {
    return await this.noteRepository.findMany(request).then((items) => ({
      ...items,
      data: this.noteMapper.toResponseMany(items.data)!,
    }));
  }
}
