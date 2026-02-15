import { IAppCradle } from "../../../../common/di/app.cradle.interface";
import { BaseMapper } from "../../../../common/mappers/base.mapper";
import { NoteMapper } from "../../../note/infrastructure/mappers/note.mapper";
import { UserEntity } from "../../domain/entities/user.entity";
import {
  IUserResponse,
  IUserWithHashedPasswordResponse,
  IUserWithRefreshTokenResponse,
} from "../../domain/interfaces/user.interface";
import { UserDatabaseEntity } from "../persistence/user.database.entity";

export class UserMapper extends BaseMapper<
  UserEntity,
  UserDatabaseEntity,
  IUserResponse
> {
  private readonly cradle: IAppCradle;

  constructor(cradle: IAppCradle) {
    super();

    this.cradle = cradle;
  }

  private get noteMapper(): NoteMapper {
    return this.cradle.noteMapper;
  }

  public toPersistence(
    params?: UserEntity | null,
  ): UserDatabaseEntity | undefined {
    if (!params) {
      return undefined;
    }

    return new UserDatabaseEntity({
      id: params.id,
      name: params.name,
      email: params.email,
      hashedPassword: params.hashedPassword,
      refreshToken: params.refreshToken,
      notes: this.noteMapper.toPersistenceMany(params.notes),
    });
  }

  public toEntity(params?: UserDatabaseEntity | null): UserEntity | undefined {
    if (!params) {
      return undefined;
    }
    return new UserEntity({
      id: params.id,
      name: params.name,
      email: params.email,
      hashedPassword: params.hashedPassword,
      refreshToken: params.refreshToken,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      notes: this.noteMapper.toEntityMany(params.notes),
    });
  }

  public toResponse(params?: UserEntity | null): IUserResponse | undefined {
    if (!params) {
      return undefined;
    }

    return {
      id: params.id,
      name: params.name,
      email: params.email,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      notes: this.noteMapper.toResponseMany(params.notes),
    };
  }

  public toResponseWithHashedPassword(
    params?: UserEntity | null,
  ): IUserWithHashedPasswordResponse | undefined {
    if (!params) {
      return undefined;
    }

    return {
      id: params.id,
      name: params.name,
      email: params.email,
      hashedPassword: params.hashedPassword,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      notes: this.noteMapper.toResponseMany(params.notes),
    };
  }

  public toResponseWithRefreshToken(
    params?: UserEntity | null,
  ): IUserWithRefreshTokenResponse | undefined {
    if (!params) {
      return undefined;
    }

    return {
      id: params.id,
      name: params.name,
      email: params.email,
      refreshToken: params.refreshToken,
      createdAt: params.createdAt,
      updatedAt: params.updatedAt,
      notes: this.noteMapper.toResponseMany(params.notes),
    };
  }
}
