import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseMapper } from "../../../../common/mappers/base.mapper";
import { NoteEntity } from "../../domain/entities/note.entity";
import { INoteResponse } from "../../domain/interfaces/note.interface";
import { NoteDatabaseEntity } from "../persistence/note.database.entity";

export class NoteMapper extends BaseMapper<
  NoteEntity,
  NoteDatabaseEntity,
  INoteResponse
> {
  private readonly cradle: IAppCradle;

  constructor(cradle: IAppCradle) {
    super();

    this.cradle = cradle;
  }

  private get userMapper() {
    return this.cradle.userMapper;
  }

  public toPersistence(
    params?: NoteEntity | null,
  ): NoteDatabaseEntity | undefined {
    if (!params) {
      return undefined;
    }

    return new NoteDatabaseEntity({
      id: params.id,
      title: params.title,
      content: params.content,
      authorId: params.authorId,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      author: this.userMapper.toPersistence(params.author),
    });
  }

  public toEntity(params?: NoteDatabaseEntity | null): NoteEntity | undefined {
    if (!params) {
      return undefined;
    }

    return new NoteEntity({
      id: params.id,
      title: params.title,
      content: params.content,
      authorId: params.authorId,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      author: this.userMapper.toEntity(params.author),
    });
  }

  public toResponse(params?: NoteEntity | null): INoteResponse | undefined {
    if (!params) {
      return undefined;
    }

    return {
      id: params.id,
      title: params.title,
      content: params.content,
      authorId: params.authorId,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      author: this.userMapper.toResponse(params.author),
    };
  }
}
