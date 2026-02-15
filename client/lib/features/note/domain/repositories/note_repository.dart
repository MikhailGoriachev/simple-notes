import 'package:client/core/models/base_paginated.dart';
import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_create_request.dart';
import 'package:client/features/note/domain/entities/note_delete_request.dart';
import 'package:client/features/note/domain/entities/note_find_many_request.dart';
import 'package:client/features/note/domain/entities/note_update_request.dart';

abstract class NoteRepository {
  Future<BasePaginated<Note>> getNotes(NoteFindManyRequest request);
  Future<Note> noteCreate(NoteCreateRequest request);
  Future<Note> noteUpdate(NoteUpdateRequest request);
  Future<Note> noteDelete(NoteDeleteRequest request);
}
