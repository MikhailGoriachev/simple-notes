import {
  BasePaginationQuery,
  BasePaginationResponse,
} from "../../../../common/pagination/pagination.base.pagination";
import { INoteResponse } from "../../../note/domain/interfaces/note.interface";
import { UserEntity } from "../entities/user.entity";

export interface IUserResponse {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt?: Date;
  notes?: INoteResponse[];
}

export interface IUserWithHashedPasswordResponse {
  id: string;
  name: string;
  email: string;
  hashedPassword: string;
  createdAt: Date;
  updatedAt?: Date;
  notes?: INoteResponse[];
}

export interface IUserWithRefreshTokenResponse {
  id: string;
  name: string;
  email: string;
  refreshToken?: string | null;
  createdAt: Date;
  updatedAt?: Date;
  notes?: INoteResponse[];
}

export interface IFindManyUserDto {
  name?: string;
  email?: string;
}

export interface IFindOneUserDto {
  id?: string;
  email?: string;
}

export interface ICreateUserDto {
  name: string;
  email: string;
  hashedPassword: string;
}

export interface IUpdateUserDto {
  id: string;
  name?: string;
}

export interface IUpdateRefreshToken {
  id: string;
  refreshToken: string | null;
}

export interface IDeleteUserDto {
  id: string;
}

export interface IUpdatePassword {
  id: string;
  hashedPassword: string;
}

export interface IUserRepository {
  findMany(
    params: BasePaginationQuery<IFindManyUserDto>,
  ): Promise<BasePaginationResponse<UserEntity>>;
  findOne(params: IFindOneUserDto): Promise<UserEntity | undefined>;
  create(params: ICreateUserDto): Promise<UserEntity>;
  update(params: IUpdateUserDto): Promise<UserEntity>;
  updateRefreshToken(params: IUpdateRefreshToken): Promise<UserEntity>;
  delete(params: IDeleteUserDto): Promise<UserEntity>;
  updatePassword(params: IUpdatePassword): Promise<UserEntity>;
}
