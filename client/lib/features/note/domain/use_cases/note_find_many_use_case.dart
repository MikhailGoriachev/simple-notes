import 'package:client/core/models/base_paginated.dart';
import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_find_many_request.dart';
import 'package:client/features/note/domain/repositories/note_repository.dart';

class NoteFindManyUseCaseRequest {
  final int page;
  final int limit;

  NoteFindManyUseCaseRequest({
    required this.page, //
    required this.limit,
  });
}

class NoteFindManyUseCase {
  final NoteRepository repository;

  NoteFindManyUseCase(this.repository);

  Future<BasePaginated<Note>> execute(NoteFindManyUseCaseRequest request) =>
      repository.getNotes(
        NoteFindManyRequest(
          page: request.page, //
          limit: request.limit,
        ),
      );
}
