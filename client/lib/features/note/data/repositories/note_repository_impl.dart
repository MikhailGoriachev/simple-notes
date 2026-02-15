import 'package:client/core/models/base_paginated.dart';
import 'package:client/features/note/data/data_sources/note_remote_data_source.dart';
import 'package:client/features/note/data/dto/note_create_request.dart';
import 'package:client/features/note/data/dto/note_delete_request.dart';
import 'package:client/features/note/data/dto/note_find_many_request.dart';
import 'package:client/features/note/data/dto/note_update_request.dart';
import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_create_request.dart';
import 'package:client/features/note/domain/entities/note_delete_request.dart';
import 'package:client/features/note/domain/entities/note_find_many_request.dart';
import 'package:client/features/note/domain/entities/note_update_request.dart';
import 'package:client/features/note/domain/repositories/note_repository.dart';

class NoteRepositoryImpl implements NoteRepository {
  final NoteRemoteDataSource remoteDataSource;

  NoteRepositoryImpl(this.remoteDataSource);

  @override
  Future<BasePaginated<Note>> getNotes(NoteFindManyRequest request) async {
    final data = await remoteDataSource.noteFindMany(
      NoteFindManyRequestDto(page: request.page, limit: request.limit),
    );

    return BasePaginated<Note>(
      data: data.data.map((item) => item.toEntity()).toList(),
      page: data.page,
      limit: data.limit,
      total: data.total,
    );
  }

  @override
  Future<Note> noteCreate(NoteCreateRequest request) async {
    final data = await remoteDataSource.noteCreate(
      NoteCreateRequestDto(
        title: request.title, //
        content: request.content,
      ),
    );

    return data.toEntity();
  }

  @override
  Future<Note> noteUpdate(NoteUpdateRequest request) async {
    final data = await remoteDataSource.noteUpdate(
      NoteUpdateRequestDto(
        id: request.id, //
        title: request.title,
        content: request.content,
      ),
    );

    return data.toEntity();
  }

  @override
  Future<Note> noteDelete(NoteDeleteRequest request) async {
    final data = await remoteDataSource.noteDelete(
      NoteDeleteRequestDto(id: request.id),
    );

    return data.toEntity();
  }
}
