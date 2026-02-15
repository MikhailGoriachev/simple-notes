import { Repository } from "typeorm";

import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { NoteDatabaseEntity } from "../persistence/note.database.entity";
import {
  CreateNoteDto,
  DeleteNoteDto,
  FindManyNoteDto,
  FindOneNoteDto,
  INoteRepository,
  UpdateNoteDto,
} from "../../domain/interfaces/note.interface";
import { NoteEntity } from "../../domain/entities/note.entity";
import {
  BasePaginationQuery,
  BasePaginationResponse,
} from "../../../../common/pagination/pagination.base.pagination";
import { NoteMapper } from "../mappers/note.mapper";

export class NoteRepository implements INoteRepository {
  private readonly noteDatabaseRepository: Repository<NoteDatabaseEntity>;
  private readonly noteMapper: NoteMapper;

  constructor({ noteDatabaseRepository, noteMapper }: IAppCradle) {
    this.noteDatabaseRepository = noteDatabaseRepository;
    this.noteMapper = noteMapper;
  }

  public async findMany(
    params: BasePaginationQuery<FindManyNoteDto>,
  ): Promise<BasePaginationResponse<NoteEntity>> {
    const queryBuilder = this.noteDatabaseRepository.createQueryBuilder();

    if (params.filters.title) {
      queryBuilder.andWhere("title ILIKE :title", {
        title: `%${params.filters.title}%`,
      });
    }

    if (params.filters.authorId) {
      queryBuilder.andWhere({
        authorId: params.filters.authorId,
      });
    }

    const [data, total] = await queryBuilder
      .skip(params.limit * (params.page - 1))
      .take(params.limit)
      .getManyAndCount();

    return {
      data,
      page: params.page,
      limit: params.limit,
      total,
    };
  }

  public async findOne(
    params: FindOneNoteDto,
  ): Promise<NoteEntity | undefined> {
    return this.noteDatabaseRepository
      .findOneBy({ id: params.id, authorId: params.authorId })
      .then((note) => this.noteMapper.toEntity(note));
  }

  public async create(params: CreateNoteDto): Promise<NoteEntity> {
    const createdItem = this.noteDatabaseRepository.create(params);

    return this.noteDatabaseRepository
      .save(createdItem)
      .then((note) => this.noteMapper.toEntity(note)!);
  }

  public async update(params: UpdateNoteDto): Promise<NoteEntity> {
    const { id, authorId } = params;

    const existsItem = await this.noteDatabaseRepository.findOneByOrFail({
      id,
      authorId,
    });

    const itemUpdated = this.noteDatabaseRepository.merge(existsItem, params);

    return this.noteDatabaseRepository
      .save(itemUpdated)
      .then((note) => this.noteMapper.toEntity(note)!);
  }

  public async delete(params: DeleteNoteDto): Promise<NoteEntity> {
    const { id, authorId } = params;

    const existsItem = await this.noteDatabaseRepository.findOneByOrFail({
      id,
      authorId,
    });

    await this.noteDatabaseRepository.delete({ id });

    return this.noteMapper.toEntity(existsItem)!;
  }
}
