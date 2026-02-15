import {
  BasePaginationQuery,
  BasePaginationResponse,
} from "../../../../common/pagination/pagination.base.pagination";
import { IUserResponse } from "../../../user/domain/interfaces/user.interface";
import { NoteEntity } from "../entities/note.entity";

export interface INoteResponse {
  id: string;
  title: string;
  content: string;
  authorId: string;
  author?: IUserResponse;
  createdAt: Date;
  updatedAt: Date | null;
}

export interface CreateNoteDto {
  authorId: string;
  title: string;
  content: string;
}

export interface UpdateNoteDto {
  authorId?: string;
  id: string;
  title?: string;
  content?: string;
}

export interface DeleteNoteDto {
  authorId?: string;
  id: string;
}

export interface FindManyNoteDto {
  authorId?: string;
  title?: string;
}

export interface FindOneNoteDto {
  authorId?: string;
  id: string;
}

export interface INoteRepository {
  findMany(
    params: BasePaginationQuery<FindManyNoteDto>,
  ): Promise<BasePaginationResponse<NoteEntity>>;
  findOne(params: FindOneNoteDto): Promise<NoteEntity | undefined>;
  create(params: CreateNoteDto): Promise<NoteEntity>;
  update(params: UpdateNoteDto): Promise<NoteEntity>;
  delete(params: DeleteNoteDto): Promise<NoteEntity>;
}
